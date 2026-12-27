export interface AssignmentFile {
  id: 'html' | 'css' | 'js' | 'php';
  filename: string;
  language: string;
  role: string;
  content: string;
}

const HTML_CONTENT = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Meridian Registry — Online Application Form</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
  <script src="script.js" defer></script>
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a href="index.html" class="brand">Meridian Registry</a>
      <button type="button" id="fillSampleBtn" class="btn-secondary">Fill Sample Data</button>
    </div>
  </header>

  <main class="container page-main">
    <section class="intro">
      <p class="kicker">Admissions Cycle 2026–2027 · Online Registration</p>
      <h1>Online Application &amp; Registration Form</h1>
      <p class="subtitle">
        Complete all required fields below. Submitting validates your data with jQuery
        and displays a formatted, printable registration summary via PHP.
      </p>
    </section>

    <form id="registrationForm" action="submit.php" method="POST" novalidate class="form-sheet">
      <fieldset class="section-block">
        <legend>01. Personal Details</legend>
        <div class="grid-2">
          <div class="field span-2">
            <label for="fullName">Full Name <span class="req">*</span></label>
            <input type="text" id="fullName" name="fullName" placeholder="e.g. Ananya Deshmukh" required>
            <small class="error-msg" data-error="fullName"></small>
          </div>

          <div class="field">
            <label for="email">Email Address <span class="req">*</span></label>
            <input type="email" id="email" name="email" placeholder="name@example.edu" required>
            <small class="error-msg" data-error="email"></small>
          </div>

          <div class="field">
            <label for="phone">Mobile Number <span class="req">*</span></label>
            <input type="tel" id="phone" name="phone" placeholder="+1 (415) 555-0194" required>
            <small class="error-msg" data-error="phone"></small>
          </div>

          <div class="field">
            <label for="dob">Date of Birth <span class="req">*</span></label>
            <input type="date" id="dob" name="dob" required>
            <small class="error-msg" data-error="dob"></small>
          </div>

          <div class="field">
            <span class="label-text">Gender <span class="req">*</span></span>
            <div class="option-grid cols-2">
              <label class="choice"><input type="radio" name="gender" value="Female"> Female</label>
              <label class="choice"><input type="radio" name="gender" value="Male"> Male</label>
              <label class="choice"><input type="radio" name="gender" value="Non-binary"> Non-binary</label>
              <label class="choice"><input type="radio" name="gender" value="Prefer not to say"> Prefer not to say</label>
            </div>
            <small class="error-msg" data-error="gender"></small>
          </div>
        </div>
      </fieldset>

      <fieldset class="section-block">
        <legend>02. Academic Background</legend>
        <div class="grid-2">
          <div class="field">
            <label for="program">Program Applying For <span class="req">*</span></label>
            <select id="program" name="program" required>
              <option value="">Select a program</option>
              <option value="B.S. Computer Science">B.S. Computer Science</option>
              <option value="M.S. Software Engineering">M.S. Software Engineering</option>
              <option value="M.S. Data Science &amp; Analytics">M.S. Data Science &amp; Analytics</option>
              <option value="Full-Stack Web Engineering Diploma">Full-Stack Web Engineering Diploma</option>
              <option value="Cybersecurity &amp; Cloud Systems Certificate">Cybersecurity &amp; Cloud Systems Certificate</option>
            </select>
            <small class="error-msg" data-error="program"></small>
          </div>

          <div class="field">
            <label for="qualification">Highest Qualification <span class="req">*</span></label>
            <select id="qualification" name="qualification" required>
              <option value="">Select qualification</option>
              <option value="High School Diploma / Higher Secondary">High School Diploma / Higher Secondary</option>
              <option value="Associate Degree / Polytechnic Diploma">Associate Degree / Polytechnic Diploma</option>
              <option value="Bachelor's Degree (B.S. / B.E. / B.Tech / B.A.)">Bachelor's Degree (B.S. / B.E. / B.Tech / B.A.)</option>
              <option value="Master's Degree (M.S. / M.E. / M.Tech / M.A.)">Master's Degree (M.S. / M.E. / M.Tech / M.A.)</option>
            </select>
            <small class="error-msg" data-error="qualification"></small>
          </div>

          <div class="field span-2">
            <label for="institution">Previous Institution <span class="req">*</span></label>
            <input type="text" id="institution" name="institution" placeholder="e.g. Pacific Institute of Technology" required>
            <small class="error-msg" data-error="institution"></small>
          </div>

          <div class="field">
            <label for="graduationYear">Graduation Year <span class="req">*</span></label>
            <input type="text" id="graduationYear" name="graduationYear" maxlength="4" placeholder="2026" required>
            <small class="error-msg" data-error="graduationYear"></small>
          </div>

          <div class="field">
            <label for="gpa">GPA / Percentage <span class="opt">(optional)</span></label>
            <input type="text" id="gpa" name="gpa" placeholder="e.g. 3.85 / 4.00 or 88%">
          </div>
        </div>
      </fieldset>

      <fieldset class="section-block">
        <legend>03. Contact &amp; Mailing Address</legend>
        <div class="grid-2">
          <div class="field span-2">
            <label for="street">Street Address <span class="req">*</span></label>
            <input type="text" id="street" name="street" placeholder="410 Alderbrook Terrace, Apt 4B" required>
            <small class="error-msg" data-error="street"></small>
          </div>

          <div class="field">
            <label for="city">City <span class="req">*</span></label>
            <input type="text" id="city" name="city" placeholder="Seattle" required>
            <small class="error-msg" data-error="city"></small>
          </div>

          <div class="field">
            <label for="state">State / Province <span class="req">*</span></label>
            <input type="text" id="state" name="state" placeholder="Washington" required>
            <small class="error-msg" data-error="state"></small>
          </div>

          <div class="field">
            <label for="postalCode">Postal Code <span class="req">*</span></label>
            <input type="text" id="postalCode" name="postalCode" placeholder="98109" required>
            <small class="error-msg" data-error="postalCode"></small>
          </div>

          <div class="field">
            <label for="country">Country <span class="req">*</span></label>
            <input type="text" id="country" name="country" placeholder="United States" required>
            <small class="error-msg" data-error="country"></small>
          </div>
        </div>
      </fieldset>

      <fieldset class="section-block">
        <legend>04. Skills &amp; Statement of Purpose</legend>
        <div class="field">
          <span class="label-text">Technical Skills <span class="req">*</span></span>
          <div class="option-grid cols-3">
            <label class="choice"><input type="checkbox" name="skills[]" value="HTML5"> HTML5</label>
            <label class="choice"><input type="checkbox" name="skills[]" value="CSS3"> CSS3</label>
            <label class="choice"><input type="checkbox" name="skills[]" value="JavaScript"> JavaScript</label>
            <label class="choice"><input type="checkbox" name="skills[]" value="jQuery"> jQuery</label>
            <label class="choice"><input type="checkbox" name="skills[]" value="PHP"> PHP</label>
            <label class="choice"><input type="checkbox" name="skills[]" value="SQL / MySQL"> SQL / MySQL</label>
          </div>
          <small class="error-msg" data-error="skills"></small>
        </div>

        <div class="field">
          <label for="portfolioUrl">Portfolio or LinkedIn URL <span class="opt">(optional)</span></label>
          <input type="url" id="portfolioUrl" name="portfolioUrl" placeholder="https://example.edu/your-profile">
          <small class="error-msg" data-error="portfolioUrl"></small>
        </div>

        <div class="field">
          <div class="label-row">
            <label for="statement">Statement of Purpose <span class="req">*</span></label>
            <span id="charCount" class="char-count">0 / 1500</span>
          </div>
          <textarea id="statement" name="statement" rows="5" maxlength="1500" placeholder="Describe your background and academic goals..."></textarea>
          <small class="error-msg" data-error="statement"></small>
        </div>
      </fieldset>

      <div class="section-block declaration-block">
        <label class="declaration">
          <input type="checkbox" id="declaration" name="declaration" value="1">
          <span>I certify that the information submitted in this application is accurate and complete.</span>
        </label>
        <small class="error-msg" data-error="declaration"></small>
      </div>

      <div class="form-actions">
        <button type="reset" id="resetBtn" class="btn-secondary">Reset Form</button>
        <button type="submit" class="btn-primary">Submit Application</button>
      </div>
    </form>
  </main>
</body>
</html>
`;

const CSS_CONTENT = `:root {
  --bg: #fafafa;
  --surface: #ffffff;
  --ink: #0f172a;
  --muted: #475569;
  --subtle: #64748b;
  --rule: #e2e8f0;
  --accent: #1e3a8a;
  --accent-hover: #172554;
  --error: #b91c1c;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  background: var(--bg);
  color: var(--ink);
  line-height: 1.5;
}

.container {
  max-width: 920px;
  margin: 0 auto;
  padding: 0 24px;
}

.site-header {
  background: var(--surface);
  border-bottom: 1px solid var(--rule);
  position: sticky;
  top: 0;
  z-index: 10;
}

.header-inner {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 20px;
  font-weight: 600;
  color: var(--ink);
  text-decoration: none;
}

.page-main {
  padding-top: 40px;
  padding-bottom: 64px;
}

.intro {
  border-bottom: 1px solid var(--rule);
  padding-bottom: 28px;
  margin-bottom: 32px;
}

.kicker {
  font-size: 12px;
  letter-spacing: 0.08em;
  color: var(--subtle);
  margin: 0 0 8px;
}

h1 {
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(28px, 4vw, 42px);
  font-weight: 600;
  margin: 0 0 12px;
  line-height: 1.15;
}

.subtitle {
  max-width: 620px;
  font-size: 15px;
  color: var(--muted);
  margin: 0;
}

.form-sheet,
.summary-sheet {
  background: var(--surface);
  border: 1px solid var(--rule);
  border-radius: 3px;
  padding: 36px 40px;
}

.section-block {
  border: 0;
  border-bottom: 1px solid var(--rule);
  margin: 0 0 32px;
  padding: 0 0 32px;
}

.section-block legend {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 22px;
  font-weight: 600;
  color: var(--ink);
  margin-bottom: 20px;
  padding: 0;
}

.grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px 24px;
}

.span-2 { grid-column: span 2; }

.field {
  display: flex;
  flex-direction: column;
  margin-bottom: 16px;
}

.grid-2 .field { margin-bottom: 0; }

.label-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

label,
.label-text {
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
  margin-bottom: 6px;
}

.req { color: var(--error); }
.opt { font-weight: 400; color: var(--subtle); }
.char-count { font-family: ui-monospace, monospace; font-size: 12px; color: var(--subtle); }

input[type="text"],
input[type="email"],
input[type="tel"],
input[type="date"],
input[type="url"],
select,
textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 2px;
  font-size: 14px;
  color: var(--ink);
  background: #fff;
  font-family: inherit;
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(30, 58, 138, 0.12);
}

input.has-error,
select.has-error,
textarea.has-error {
  border-color: var(--error);
}

.option-grid {
  display: grid;
  gap: 10px;
}

.cols-2 { grid-template-columns: repeat(2, 1fr); }
.cols-3 { grid-template-columns: repeat(3, 1fr); }

.choice {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid #cbd5e1;
  border-radius: 2px;
  padding: 9px 12px;
  font-size: 14px;
  font-weight: 400;
  cursor: pointer;
  margin: 0;
}

.choice input { accent-color: var(--accent); }

.declaration {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 16px;
  background: #f8fafc;
  border: 1px solid var(--rule);
  border-radius: 2px;
  font-size: 14px;
  font-weight: 400;
  cursor: pointer;
}

.declaration input { margin-top: 3px; accent-color: var(--accent); }

.error-msg {
  color: var(--error);
  font-size: 12px;
  margin-top: 6px;
  min-height: 16px;
}

.form-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.btn-primary,
.btn-secondary {
  padding: 11px 22px;
  font-size: 14px;
  font-weight: 600;
  border-radius: 2px;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.btn-primary {
  background: var(--accent);
  color: #fff;
  border: 1px solid var(--accent);
}

.btn-primary:hover { background: var(--accent-hover); }

.btn-secondary {
  background: #fff;
  color: #334155;
  border: 1px solid #cbd5e1;
}

.btn-secondary:hover { background: #f8fafc; }

/* Formatted Confirmation Output Styles */
.summary-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;
  border-bottom: 2px solid var(--ink);
  padding-bottom: 24px;
  margin-bottom: 28px;
}

.summary-meta {
  font-family: ui-monospace, monospace;
  font-size: 12px;
  color: var(--muted);
  text-align: right;
  line-height: 1.8;
}

.summary-section {
  border-bottom: 1px solid var(--rule);
  padding: 20px 0 24px;
}

.summary-section h2 {
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent);
  margin: 0 0 16px;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px 28px;
  margin: 0;
}

.detail-grid dt {
  font-size: 12px;
  color: var(--subtle);
  margin-bottom: 3px;
}

.detail-grid dd {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  color: var(--ink);
}

.statement-box {
  background: #f8fafc;
  border: 1px solid var(--rule);
  padding: 18px 20px;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 15px;
  line-height: 1.7;
  white-space: pre-line;
}

@media (max-width: 640px) {
  .form-sheet, .summary-sheet { padding: 24px 20px; }
  .grid-2, .cols-2, .cols-3, .detail-grid { grid-template-columns: 1fr; }
  .span-2 { grid-column: auto; }
  .summary-header { flex-direction: column; }
  .summary-meta { text-align: left; }
  .form-actions { flex-direction: column-reverse; align-items: stretch; }
}

@media print {
  .no-print, .site-header { display: none !important; }
  body { background: #fff; }
  .summary-sheet { border: none; padding: 0; }
}
`;

const JS_CONTENT = `$(function () {
  var $form = $('#registrationForm');
  var $statement = $('#statement');
  var $charCount = $('#charCount');

  function setError(field, message) {
    $('[data-error="' + field + '"]').text(message || '');
    var $el = $('[name="' + field + '"]');
    if ($el.length && !$el.is(':radio,:checkbox')) {
      $el.toggleClass('has-error', Boolean(message));
    }
  }

  function updateCounter() {
    var len = $statement.val().length;
    $charCount.text(len + ' / 1500');
  }

  function validateForm() {
    var valid = true;

    var fullName = $.trim($('#fullName').val());
    if (fullName.length < 2) {
      setError('fullName', 'Please enter your full name (at least 2 characters).');
      valid = false;
    } else {
      setError('fullName', '');
    }

    var email = $.trim($('#email').val());
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(email)) {
      setError('email', 'Please enter a valid email address.');
      valid = false;
    } else {
      setError('email', '');
    }

    var phone = $.trim($('#phone').val());
    var digits = phone.replace(/\\D/g, '').length;
    if (digits < 7 || digits > 15 || !/^[+\\d\\s().-]+$/.test(phone)) {
      setError('phone', 'Enter a valid mobile number (7 to 15 digits).');
      valid = false;
    } else {
      setError('phone', '');
    }

    if (!$('#dob').val()) {
      setError('dob', 'Please select your date of birth.');
      valid = false;
    } else {
      setError('dob', '');
    }

    if (!$('input[name="gender"]:checked').length) {
      setError('gender', 'Please select a gender option.');
      valid = false;
    } else {
      setError('gender', '');
    }

    if (!$('#program').val()) {
      setError('program', 'Please choose a program.');
      valid = false;
    } else {
      setError('program', '');
    }

    if (!$('#qualification').val()) {
      setError('qualification', 'Please select your highest qualification.');
      valid = false;
    } else {
      setError('qualification', '');
    }

    if ($.trim($('#institution').val()).length < 2) {
      setError('institution', 'Please enter your previous institution.');
      valid = false;
    } else {
      setError('institution', '');
    }

    var year = $.trim($('#graduationYear').val());
    if (!/^\\d{4}$/.test(year) || Number(year) < 1960 || Number(year) > 2032) {
      setError('graduationYear', 'Enter a year between 1960 and 2032.');
      valid = false;
    } else {
      setError('graduationYear', '');
    }

    if ($.trim($('#street').val()).length < 4) {
      setError('street', 'Please enter your street address.');
      valid = false;
    } else {
      setError('street', '');
    }

    if ($.trim($('#city').val()).length < 2) {
      setError('city', 'Please enter your city.');
      valid = false;
    } else {
      setError('city', '');
    }

    if ($.trim($('#state').val()).length < 2) {
      setError('state', 'Please enter your state or province.');
      valid = false;
    } else {
      setError('state', '');
    }

    if ($.trim($('#postalCode').val()).length < 3) {
      setError('postalCode', 'Please enter a valid postal code.');
      valid = false;
    } else {
      setError('postalCode', '');
    }

    if ($.trim($('#country').val()).length < 2) {
      setError('country', 'Please enter your country.');
      valid = false;
    } else {
      setError('country', '');
    }

    if (!$('input[name="skills[]"]:checked').length) {
      setError('skills', 'Select at least one technical skill.');
      valid = false;
    } else {
      setError('skills', '');
    }

    var portfolio = $.trim($('#portfolioUrl').val());
    if (portfolio && !/^https?:\\/\\//i.test(portfolio)) {
      setError('portfolioUrl', 'URL must begin with http:// or https://.');
      valid = false;
    } else {
      setError('portfolioUrl', '');
    }

    if ($.trim($statement.val()).length < 20) {
      setError('statement', 'Write at least 20 characters in your statement.');
      valid = false;
    } else {
      setError('statement', '');
    }

    if (!$('#declaration').is(':checked')) {
      setError('declaration', 'Please confirm the declaration before submitting.');
      valid = false;
    } else {
      setError('declaration', '');
    }

    return valid;
  }

  $statement.on('input', updateCounter);

  $('#fillSampleBtn').on('click', function () {
    $('#fullName').val('Ananya Deshmukh');
    $('#email').val('ananya.deshmukh@example.edu');
    $('#phone').val('+1 (415) 555-0194');
    $('#dob').val('2004-05-14');
    $('input[name="gender"][value="Female"]').prop('checked', true);
    $('#program').val('M.S. Software Engineering');
    $('#qualification').val("Bachelor's Degree (B.S. / B.E. / B.Tech / B.A.)");
    $('#institution').val('Pacific Institute of Technology');
    $('#graduationYear').val('2026');
    $('#gpa').val('3.88 / 4.00');
    $('#street').val('410 Alderbrook Terrace, Apt 4B');
    $('#city').val('Seattle');
    $('#state').val('Washington');
    $('#postalCode').val('98109');
    $('#country').val('United States');
    $('input[name="skills[]"]').prop('checked', false);
    ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'PHP', 'SQL / MySQL'].forEach(function (skill) {
      $('input[name="skills[]"][value="' + skill + '"]').prop('checked', true);
    });
    $('#portfolioUrl').val('https://example.edu/ananya-deshmukh');
    $statement.val(
      'During my undergraduate studies in Computer Science, I designed accessible web portals and server-rendered registration systems using PHP, MySQL, and jQuery.'
    );
    $('#declaration').prop('checked', true);
    $('.error-msg').text('');
    $('.has-error').removeClass('has-error');
    updateCounter();
  });

  $('#resetBtn').on('click', function () {
    $('.error-msg').text('');
    $('.has-error').removeClass('has-error');
    setTimeout(updateCounter, 0);
  });

  $form.on('submit', function (e) {
    if (!validateForm()) {
      e.preventDefault();
      var $firstError = $('.error-msg').filter(function () {
        return $.trim($(this).text()).length > 0;
      }).first();
      if ($firstError.length) {
        $('html, body').animate({ scrollTop: $firstError.offset().top - 120 }, 250);
      }
    }
  });

  updateCounter();
});
`;

const PHP_CONTENT = `<?php
declare(strict_types=1);

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.html');
    exit;
}

function clean_input(string $key, int $maxLength = 250): string {
    $value = $_POST[$key] ?? '';
    if (!is_string($value)) {
        return '';
    }
    return mb_substr(trim($value), 0, $maxLength);
}

function e(string $value): string {
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

$fullName       = clean_input('fullName', 100);
$email          = clean_input('email', 120);
$phone          = clean_input('phone', 24);
$dob            = clean_input('dob', 10);
$gender         = clean_input('gender', 40);
$program        = clean_input('program', 100);
$qualification  = clean_input('qualification', 100);
$institution    = clean_input('institution', 150);
$graduationYear = clean_input('graduationYear', 4);
$gpa            = clean_input('gpa', 24);
$street         = clean_input('street', 180);
$city           = clean_input('city', 80);
$state          = clean_input('state', 80);
$postalCode     = clean_input('postalCode', 20);
$country        = clean_input('country', 80);
$portfolioUrl   = clean_input('portfolioUrl', 240);
$statement      = clean_input('statement', 1500);
$declaration    = isset($_POST['declaration']);

$rawSkills = $_POST['skills'] ?? [];
$skills = [];
if (is_array($rawSkills)) {
    foreach ($rawSkills as $skill) {
        if (is_string($skill)) {
            $trimmed = mb_substr(trim($skill), 0, 40);
            if ($trimmed !== '') {
                $skills[] = $trimmed;
            }
        }
    }
}

$errors = [];
if (mb_strlen($fullName) < 2) {
    $errors[] = 'Full name is required.';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'A valid email address is required.';
}
if (mb_strlen($phone) < 7) {
    $errors[] = 'A valid mobile number is required.';
}
if ($dob === '' || $gender === '' || $program === '' || $qualification === '') {
    $errors[] = 'All required personal and academic fields must be completed.';
}
if ($portfolioUrl !== '') {
    $validUrl = filter_var($portfolioUrl, FILTER_VALIDATE_URL);
    $scheme = $validUrl ? strtolower((string) parse_url($portfolioUrl, PHP_URL_SCHEME)) : '';
    if (!$validUrl || !in_array($scheme, ['http', 'https'], true)) {
        $errors[] = 'Portfolio URL must start with http:// or https://.';
        $portfolioUrl = '';
    }
}
if (count($skills) === 0) {
    $errors[] = 'Select at least one technical skill.';
}
if (mb_strlen($statement) < 20) {
    $errors[] = 'Statement of purpose must be at least 20 characters.';
}
if (!$declaration) {
    $errors[] = 'You must confirm the declaration statement.';
}

$formattedDob = $dob;
$dobDate = DateTime::createFromFormat('Y-m-d', $dob);
if ($dobDate !== false) {
    $formattedDob = $dobDate->format('d F Y');
}

$referenceId = 'MRD-' . date('Y') . '-' . random_int(1000, 9999);
$submittedAt = date('d M Y, h:i A');
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Application Summary — <?php echo e($referenceId); ?></title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="site-header no-print">
    <div class="container header-inner">
      <a href="index.html" class="brand">Meridian Registry</a>
      <div style="display:flex;gap:10px;">
        <button type="button" onclick="window.print()" class="btn-primary">Print Summary</button>
        <a href="index.html" class="btn-secondary">New Application</a>
      </div>
    </div>
  </header>

  <main class="container page-main">
    <?php if (!empty($errors)): ?>
      <article class="summary-sheet">
        <p class="kicker">Validation Error</p>
        <h1>Please review your submission</h1>
        <ul>
          <?php foreach ($errors as $error): ?>
            <li><?php echo e($error); ?></li>
          <?php endforeach; ?>
        </ul>
        <p><a href="index.html" class="btn-primary">Return to Form</a></p>
      </article>
    <?php else: ?>
      <article class="summary-sheet">
        <header class="summary-header">
          <div>
            <p class="kicker">Meridian Registry · Official Registration Summary</p>
            <h1><?php echo e($fullName); ?></h1>
            <p style="margin:6px 0 0;color:#1e3a8a;font-weight:500;"><?php echo e($program); ?></p>
          </div>
          <div class="summary-meta">
            <div>Ref: <strong><?php echo e($referenceId); ?></strong></div>
            <div>Submitted: <?php echo e($submittedAt); ?></div>
            <div>Status: Recorded</div>
          </div>
        </header>

        <section class="summary-section">
          <h2>01. Personal Details</h2>
          <dl class="detail-grid">
            <div><dt>Full Name</dt><dd><?php echo e($fullName); ?></dd></div>
            <div><dt>Gender</dt><dd><?php echo e($gender); ?></dd></div>
            <div><dt>Email Address</dt><dd><?php echo e($email); ?></dd></div>
            <div><dt>Mobile Number</dt><dd><?php echo e($phone); ?></dd></div>
            <div><dt>Date of Birth</dt><dd><?php echo e($formattedDob); ?></dd></div>
          </dl>
        </section>

        <section class="summary-section">
          <h2>02. Academic Credentials</h2>
          <dl class="detail-grid">
            <div><dt>Program Selected</dt><dd><?php echo e($program); ?></dd></div>
            <div><dt>Highest Qualification</dt><dd><?php echo e($qualification); ?></dd></div>
            <div><dt>Previous Institution</dt><dd><?php echo e($institution); ?></dd></div>
            <div><dt>Graduation Year</dt><dd><?php echo e($graduationYear); ?></dd></div>
            <?php if ($gpa !== ''): ?>
              <div><dt>GPA / Percentage</dt><dd><?php echo e($gpa); ?></dd></div>
            <?php endif; ?>
          </dl>
        </section>

        <section class="summary-section">
          <h2>03. Mailing Address</h2>
          <dl class="detail-grid">
            <div style="grid-column:span 2;">
              <dt>Correspondence Address</dt>
              <dd><?php echo e($street); ?><br><?php echo e($city); ?>, <?php echo e($state); ?> <?php echo e($postalCode); ?><br><?php echo e($country); ?></dd>
            </div>
          </dl>
        </section>

        <section class="summary-section" style="border-bottom:none;">
          <h2>04. Skills &amp; Statement of Purpose</h2>
          <dl class="detail-grid">
            <div style="grid-column:span 2;">
              <dt>Technical Skills</dt>
              <dd><?php echo e(implode(' · ', $skills)); ?></dd>
            </div>
            <?php if ($portfolioUrl !== ''): ?>
              <div style="grid-column:span 2;">
                <dt>Portfolio / LinkedIn</dt>
                <dd><a href="<?php echo e($portfolioUrl); ?>" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;"><?php echo e($portfolioUrl); ?></a></dd>
              </div>
            <?php endif; ?>
            <div style="grid-column:span 2;">
              <dt>Statement of Purpose</dt>
              <dd class="statement-box"><?php echo e($statement); ?></dd>
            </div>
          </dl>
        </section>
      </article>
    <?php endif; ?>
  </main>
</body>
</html>
`;

export const ASSIGNMENT_FILES: AssignmentFile[] = [
  {
    id: 'html',
    filename: 'index.html',
    language: 'HTML5',
    role: 'Semantic registration form markup loading jQuery, stylesheet, and submit action to submit.php.',
    content: HTML_CONTENT,
  },
  {
    id: 'css',
    filename: 'style.css',
    language: 'CSS3',
    role: 'Responsive editorial styling for both the application form and the formatted printable PHP summary.',
    content: CSS_CONTENT,
  },
  {
    id: 'js',
    filename: 'script.js',
    language: 'JavaScript / jQuery',
    role: 'Interactive jQuery form validation, live character count, sample autofill, and reset cleanup.',
    content: JS_CONTENT,
  },
  {
    id: 'php',
    filename: 'submit.php',
    language: 'PHP 8',
    role: 'Server-side validation, htmlspecialchars() output escaping, and formatted confirmation rendering.',
    content: PHP_CONTENT,
  },
];
