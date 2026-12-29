(function(){
  var form = document.getElementById('apkContactForm');
  var fb = document.getElementById('apkContactFeedback');
  if (!form || !fb) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    e.stopImmediatePropagation();
    var name = document.getElementById('apkName').value.trim();
    var email = document.getElementById('apkEmail').value.trim();
    var subject = document.getElementById('apkSubject').value.trim();
    var message = document.getElementById('apkMessage').value.trim();
    if (!name || !email || !subject || !message) {
      fb.className = 'apk-fb apk-fb-error';
      fb.textContent = 'Mohon lengkapi semua kolom yang wajib diisi.';
      return;
    }
    var mailtoSubject = encodeURIComponent('[Website AlPeKaje] ' + subject);
    var mailtoBody = encodeURIComponent('Nama: ' + name + '\nEmail: ' + email + '\n\nPesan:\n' + message);
    var mailtoUrl = 'mailto:alpekaje@gmail.com?subject=' + mailtoSubject + '&body=' + mailtoBody;
    fb.className = 'apk-fb apk-fb-success';
    fb.innerHTML = 'Aplikasi email Anda sedang dibuka untuk mengirim pesan ke <strong>alpekaje@gmail.com</strong>. Jika tidak terbuka otomatis, <a href="' + mailtoUrl + '" class="apk-fb-link">klik di sini</a> atau kirim langsung ke <strong>alpekaje@gmail.com</strong>.';
    window.location.href = mailtoUrl;
  }, true);
})();