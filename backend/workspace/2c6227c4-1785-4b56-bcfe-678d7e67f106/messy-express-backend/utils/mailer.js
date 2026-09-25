function sendEmail(to, subject, body) {
  console.log(`Sending email to ${to} with subject "${subject}": ${body}`);
  return true;
}

module.exports = { sendEmail };
