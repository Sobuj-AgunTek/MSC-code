// src/controllers/smsController.js
const SmsLog = require('../models/SmsLog');
const Setting = require('../models/Setting');
const ActivityLog = require('../models/ActivityLog');
const { asyncHandler } = require('../middleware/errorHandler');

/** The single integration point for a real gateway (bulksmsbd, MimSMS, Twilio...). */
async function dispatchToProvider(recipients, message) {
  // Example (uncomment + adapt when you have a provider):
  // const url = `${process.env.SMS_API_URL}?api_key=${process.env.SMS_API_KEY}` +
  //   `&senderid=${process.env.SMS_SENDER_ID}&number=${recipients.join(',')}` +
  //   `&message=${encodeURIComponent(message)}`;
  // const resp = await fetch(url);
  // const data = await resp.json();
  // return { ok: resp.ok, ref: data.message_id || null };
  return { ok: true, ref: `MOCK-${Date.now()}` };
}

/** POST /api/sms/send  Body: { message, recipients: [] } */
const sendBulk = asyncHandler(async (req, res) => {
  const { message } = req.body;
  const recipients = Array.isArray(req.body.recipients) ? req.body.recipients : [];
  if (!message || recipients.length === 0) {
    return res.status(400).json({ success: false, message: 'message and a non-empty recipients array are required.' });
  }

  const balSetting = await Setting.findOne({ key: 'sms_balance' });
  const balance = balSetting ? Number(balSetting.value) : 0;
  if (balance < recipients.length) {
    return res.status(402).json({ success: false, message: 'Insufficient SMS balance.' });
  }

  const log = await SmsLog.create({
    message,
    recipients,
    recipientCount: recipients.length,
    status: 'queued',
    sentBy: req.user.id,
  });

  const result = await dispatchToProvider(recipients, message);
  log.status = result.ok ? 'sent' : 'failed';
  log.providerRef = result.ref;
  await log.save();

  if (result.ok) {
    await Setting.updateOne({ key: 'sms_balance' }, { value: balance - recipients.length });
    await ActivityLog.create({
      actionType: 'SMS',
      description: `Sent SMS to ${recipients.length} recipient(s)`,
      userId: req.user.id,
    });
  }

  res.json({
    success: result.ok,
    message: result.ok ? `SMS sent to ${recipients.length} recipient(s).` : 'SMS dispatch failed.',
    remainingBalance: result.ok ? balance - recipients.length : balance,
  });
});

module.exports = { sendBulk };
