
"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import styles from "./forgot-password.module.css";

type RecoveryStep = "phone" | "otp" | "reset";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<RecoveryStep>("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [noticeType, setNoticeType] = useState<"success" | "error">("success");

  function showNotice(message: string, type: "success" | "error") {
    setNotice(message);
    setNoticeType(type);
  }

  async function requestOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setNotice("");

    try {
      const response = await fetch(
        "http://localhost:3001/api/auth/password-reset/request-otp",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone: phone.trim() }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(", ")
            : data.message || "OTP Request সফল হয়নি।"
        );
      }

      showNotice(
        "OTP Request গ্রহণ করা হয়েছে। Development Mode-এ Backend Terminal-এ OTP দেখুন।",
        "success"
      );
      setStep("otp");
    } catch (error) {
      showNotice(
        error instanceof Error ? error.message : "Server-এর সঙ্গে যোগাযোগ করা যাচ্ছে না।",
        "error"
      );
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setNotice("");

    try {
      const response = await fetch(
        "http://localhost:3001/api/auth/password-reset/verify-otp",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            phone: phone.trim(),
            otp: otp.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(", ")
            : data.message || "OTP Verification সফল হয়নি।"
        );
      }

      if (!data.resetToken) {
        throw new Error("Reset Token পাওয়া যায়নি।");
      }

      setResetToken(data.resetToken);
      setStep("reset");
      showNotice("OTP সফলভাবে যাচাই হয়েছে। নতুন Password সেট করুন।", "success");
    } catch (error) {
      showNotice(
        error instanceof Error ? error.message : "OTP Verification ব্যর্থ হয়েছে।",
        "error"
      );
    } finally {
      setLoading(false);
    }
  }

  async function resetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");

    if (newPassword !== confirmPassword) {
      showNotice("দুটি Password মিলছে না।", "error");
      return;
    }

    if (newPassword.length < 8) {
      showNotice("Password কমপক্ষে ৮ অক্ষরের হতে হবে।", "error");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:3001/api/auth/password-reset/reset",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            phone: phone.trim(),
            resetToken,
            newPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(", ")
            : data.message || "Password Reset সফল হয়নি।"
        );
      }

      setNotice("Password সফলভাবে পরিবর্তন হয়েছে। এখন নতুন Password দিয়ে Login করুন।");
      setNoticeType("success");
      setStep("phone");
      setOtp("");
      setResetToken("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      showNotice(
        error instanceof Error ? error.message : "Password Reset ব্যর্থ হয়েছে।",
        "error"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="KHAMARIKA homepage">
          <Image
            src="/assets/logos/fosol-logo.png"
            alt=""
            width={28}
            height={28}
            className={styles.logo}
          />
          <span>খামারীকা</span>
        </Link>
      </header>

      <div className={styles.content}>
        <aside className={styles.promo}>
          <div className={styles.photoWrap}>
            <Image
              src="/assets/images/hompage_krishok.png"
              alt="সবুজ ধানক্ষেতে একজন কৃষক"
              fill
              priority
              sizes="(max-width: 800px) 100vw, 38vw"
              className={styles.photo}
            />
          </div>

          <div className={styles.promoText}>
            <h1>কৃষির প্রতিটি ধাপে,<br />আপনার বিশ্বস্ত সাথী।</h1>
            <p>
              একটি অ্যাকাউন্টেই আপনার খামার, ফসল,
              বিশেষজ্ঞের সহায়তা ও নিজের বাজার।
            </p>
            <ul>
              <li>সহজ খামার ব্যবস্থাপনা</li>
              <li>সঠিক সময়ে বিশেষজ্ঞের যোগাযোগ</li>
              <li>সরাসরি কৃষক–ক্রেতার সংযোগ</li>
            </ul>
          </div>
        </aside>

        <section className={styles.formPanel}>
          <div className={styles.formInner}>
            {step === "phone" && (
              <>
                <h2>পাসওয়ার্ড ভুলে গেছেন?</h2>
                <p className={styles.description}>
                  আপনার অ্যাকাউন্টে যুক্ত মোবাইল নম্বরটি দিন।
                  আমরা Password Recovery-এর পরবর্তী ধাপ শুরু করব।
                </p>

                <form onSubmit={requestOtp} className={styles.form}>
                  <div className={styles.field}>
                    <label htmlFor="phone">মোবাইল নম্বর</label>
                    <input
                      id="phone"
                      type="tel"
                      inputMode="numeric"
                      placeholder="01XXXXXXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      pattern="01[3-9][0-9]{8}"
                      title="সঠিক ১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন"
                      required
                    />
                  </div>

                  <button type="submit" className={styles.submitButton} disabled={loading}>
                    {loading ? "অপেক্ষা করুন..." : "OTP পাঠান"}
                  </button>
                </form>
              </>
            )}

            {step === "otp" && (
              <>
                <h2>OTP যাচাই করুন</h2>
                <p className={styles.description}>
                  {phone} নম্বরের জন্য Backend Terminal-এ পাওয়া ৬ সংখ্যার OTP লিখুন।
                </p>

                <form onSubmit={verifyOtp} className={styles.form}>
                  <div className={styles.field}>
                    <label htmlFor="otp">৬ সংখ্যার OTP</label>
                    <input
                      id="otp"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      placeholder="123456"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      pattern="[0-9]{6}"
                      maxLength={6}
                      required
                    />
                  </div>

                  <button type="submit" className={styles.submitButton} disabled={loading}>
                    {loading ? "যাচাই হচ্ছে..." : "OTP Verify করুন"}
                  </button>

                  <button
                    type="button"
                    className={styles.submitButton}
                    disabled={loading}
                    onClick={() => {
                      setStep("phone");
                      setOtp("");
                      setNotice("");
                    }}
                  >
                    অন্য নম্বর ব্যবহার করুন
                  </button>
                </form>
              </>
            )}

            {step === "reset" && (
              <>
                <h2>নতুন Password সেট করুন</h2>
                <p className={styles.description}>
                  আপনার নতুন Password লিখুন। কমপক্ষে ৮ অক্ষর হতে হবে।
                </p>

                <form onSubmit={resetPassword} className={styles.form}>
                  <div className={styles.field}>
                    <label htmlFor="newPassword">নতুন Password</label>
                    <input
                      id="newPassword"
                      type="password"
                      autoComplete="new-password"
                      placeholder="নতুন Password লিখুন"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      minLength={8}
                      maxLength={100}
                      required
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="confirmPassword">নতুন Password আবার লিখুন</label>
                    <input
                      id="confirmPassword"
                      type="password"
                      autoComplete="new-password"
                      placeholder="Password নিশ্চিত করুন"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      minLength={8}
                      maxLength={100}
                      required
                    />
                  </div>

                  <button type="submit" className={styles.submitButton} disabled={loading}>
                    {loading ? "Password পরিবর্তন হচ্ছে..." : "নতুন Password সেট করুন"}
                  </button>
                </form>
              </>
            )}

            {notice && (
              <p
                className={styles.notice}
                role="status"
                style={{ color: noticeType === "error" ? "#b42318" : "#236b4e" }}
              >
                {notice}
              </p>
            )}

            <p className={styles.backLink}>
              পাসওয়ার্ড মনে পড়েছে? <Link href="/login">লগইন করুন</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
