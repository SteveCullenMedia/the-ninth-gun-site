(function () {
  'use strict';
  var K = window.DemoStack;
  if (!K) return;
  K.config(window.SITE || {}).start({ visits: false });      // not the game: page views and clicks only
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-track]');
    if (a) K.track(a.getAttribute('data-track'), { from: a.getAttribute('data-from') });
  });
  // A link to the demo keeps the utm tags the visitor came with.
  var tags = (location.search.match(/[?&]utm_(source|medium|campaign)=[^&#]*/g) || []).map(function (x) { return x.slice(1); }).join('&');
  if (tags) [].forEach.call(document.querySelectorAll('a[href="play/"]'), function (a) { a.setAttribute('href', 'play/?' + tags); });
  var form = document.getElementById('notify-form');
  if (!form || !K.kitOn() || !window.fetch) return;
  var status = document.getElementById('status'), field = form.elements.email_address;
  function say(text, bad) { status.textContent = text; status.className = bad ? 'status bad' : 'status'; }
  form.noValidate = true;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = field.value.trim();
    if (!K.validEmail(email)) { say('That address does not look right.', true); field.focus(); return; }
    say('Sending.');
    K.kitSubmit(email).then(function () { field.value = ''; say('Sent. Check your email to confirm.'); }, function () { say('That did not go through. Try again later.', true); });
  });
})();
