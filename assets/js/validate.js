/* ==========================================================================
   PT. ADI DHARMA ABADI — Form Validation & Lead Dispatch (validate.js)
   Supports PHP cPanel mailer.php with seamless mailto/WhatsApp fallback
   ========================================================================== */

(function () {
  function isValidEmail(email) {
    return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  }

  function validateForm(form) {
    let valid = true;
    form.querySelectorAll('.form-control').forEach(function (el) {
      el.classList.remove('error');
    });

    form.querySelectorAll('[required]').forEach(function (el) {
      const val = (el.value || '').trim();
      if (!val) {
        valid = false;
        el.classList.add('error');
      }
    });

    const emailField = form.querySelector('input[type="email"]');
    if (emailField && emailField.value.trim() && !isValidEmail(emailField.value.trim())) {
      valid = false;
      emailField.classList.add('error');
    }

    return valid;
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('form.needs-validation').forEach(function (form) {
      form.querySelectorAll('.form-control').forEach(function (input) {
        input.addEventListener('input', function () {
          input.classList.remove('error');
        });
      });

      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        const feedback = form.querySelector('.form-feedback');
        if (feedback) {
          feedback.className = 'form-feedback';
          feedback.textContent = '';
        }

        if (!validateForm(form)) {
          if (feedback) {
            feedback.className = 'form-feedback error';
            feedback.textContent = 'Mohon lengkapi seluruh kolom wajib dengan format yang benar.';
          }
          return;
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalLabel = submitBtn ? submitBtn.innerHTML : '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Memproses Pengiriman...';
        }

        const formData = new FormData(form);
        const mode = form.getAttribute('data-form-type') || 'proposal';

        if (mode === 'career') {
          const nama = formData.get('nama') || '';
          const email = formData.get('email') || '';
          const telepon = formData.get('telepon') || '';
          const posisi = formData.get('posisi') || '';
          const domisili = formData.get('domisili') || '';
          const pengalaman = formData.get('pesan') || '';

          const subject = encodeURIComponent('Lamaran Kerja - ' + posisi + ' - ' + nama);
          const body = encodeURIComponent(
            'Yth. HRD PT. Adi Dharma Abadi,\n\n' +
            'Berikut data lamaran saya:\n' +
            'Nama Lengkap: ' + nama + '\n' +
            'Posisi yang Dilamar: ' + posisi + '\n' +
            'Domisili: ' + domisili + '\n' +
            'No. Telepon / WA: ' + telepon + '\n' +
            'Email: ' + email + '\n\n' +
            'Ringkasan Pengalaman & Sertifikasi:\n' + pengalaman + '\n\n' +
            '(Mohon lampirkan berkas CV & sertifikat pendukung pada email ini)'
          );

          if (feedback) {
            feedback.className = 'form-feedback success';
            feedback.innerHTML =
              'Data lamaran telah disiapkan. Silakan lanjutkan pengiriman melalui aplikasi email Anda ke <strong>adidharmaabadipt@gmail.com</strong> beserta lampiran CV.';
          }
          window.location.href = 'mailto:adidharmaabadipt@gmail.com?subject=' + subject + '&body=' + body;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalLabel;
          }
          return;
        }

        // Proposal / Consultation form: try mailer.php first, fallback cleanly to mailto
        let sentViaServer = false;
        try {
          const res = await fetch('mailer.php', {
            method: 'POST',
            body: formData
          });
          if (res.ok) {
            const text = (await res.text()).trim();
            if (text === 'sukses') {
              sentViaServer = true;
            }
          }
        } catch (_) {
          sentViaServer = false;
        }

        if (sentViaServer) {
          if (feedback) {
            feedback.className = 'form-feedback success';
            feedback.textContent = 'Terima kasih! Permintaan penawaran Anda telah terkirim ke tim PT. Adi Dharma Abadi.';
          }
          form.reset();
        } else {
          const nama = formData.get('nama') || '';
          const perusahaan = formData.get('perusahaan') || '-';
          const email = formData.get('email') || '';
          const telepon = formData.get('telepon') || '';
          const layanan = formData.get('layanan') || '';
          const pesan = formData.get('pesan') || '';

          const subject = encodeURIComponent('Permintaan Proposal Layanan - ' + perusahaan + ' (' + layanan + ')');
          const body = encodeURIComponent(
            'Yth. Tim Marketing PT. Adi Dharma Abadi,\n\n' +
            'Kami ingin berkonsultasi / meminta penawaran kerjasama layanan dengan rincian berikut:\n\n' +
            'Nama PIC: ' + nama + '\n' +
            'Instansi / Perusahaan: ' + perusahaan + '\n' +
            'Email: ' + email + '\n' +
            'Telepon / WhatsApp: ' + telepon + '\n' +
            'Kebutuhan Layanan: ' + layanan + '\n\n' +
            'Rincian Kebutuhan:\n' + pesan + '\n'
          );

          if (feedback) {
            feedback.className = 'form-feedback success';
            feedback.innerHTML =
              'Permintaan proposal siap dikirim ke <strong>adidharmaabadipt@gmail.com</strong>. Aplikasi email Anda sedang dibuka, atau hubungi langsung Kantor Pusat di <strong>(021) 87983155</strong>.';
          }
          window.location.href = 'mailto:adidharmaabadipt@gmail.com?subject=' + subject + '&body=' + body;
        }

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalLabel;
        }
      });
    });
  });
})();
