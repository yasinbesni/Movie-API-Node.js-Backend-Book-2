import { sendEmail } from "./email.js";
import { verificationLink, passwordResetLink } from "../utils/accountEmails.js";

export const sendVerificationEmail = (to, rawToken) =>
  sendEmail({
    to,
    subject: "E-posta adresini doğrula",
    text: `Adresini doğrulamak için: ${verificationLink(rawToken)}`,
  });

export const sendPasswordResetEmail = (to, rawToken) =>
  sendEmail({
    to,
    subject: "Parolanı yenile",
    text: `Yeni parola belirlemek için: ${passwordResetLink(rawToken)}`,
  });
