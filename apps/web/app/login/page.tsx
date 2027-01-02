 "use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import styles from "./login.module.css";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

 
async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);

  const payload = {
    phone: String(formData.get("phone") || "").trim(),
    password: String(formData.get("password") || ""),
  };

  setLoading(true);
  setNotice("");

  try {
    const response = await fetch(
      "http://localhost:3001/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        Array.isArray(data.message)
          ? data.message.join(", ")
          : data.message || "Login সফল হয়নি।"
      );
    }

    if (!data.accessToken) {
      throw new Error("Backend থেকে Access Token পাওয়া যায়নি।");
    }

    sessionStorage.setItem(
      "khamarika_access_token",
      data.accessToken
    );

   setNotice("Login সফল হয়েছে! Dashboard-এ নেওয়া হচ্ছে...");

router.push("/dashboard");

  } catch (error) {
    setNotice(
      error instanceof Error
        ? error.message
        : "Server-এর সঙ্গে যোগাযোগ করা যাচ্ছে না।"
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
            <div className={styles.heading}>
              <h2>লগইন তথ্য যাচাই করুন</h2>
              <p>আপনার অ্যাকাউন্টে প্রবেশ করতে তথ্য দিন।</p>
            </div>

            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.field}>
                <label htmlFor="phone">মোবাইল নম্বর</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  placeholder="01XXXXXXXXX"
                  autoComplete="tel"
                  pattern="01[0-9]{9}"
                  title="১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন"
                  required
                />
              </div>

              <div className={styles.field}>
                <div className={styles.passwordLabel}>
                  <label htmlFor="password">পাসওয়ার্ড</label>
                  <Link href="/forgot-password">পাসওয়ার্ড ভুলে গেছেন?</Link>
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="আপনার পাসওয়ার্ড লিখুন"
                  autoComplete="current-password"
                  required
                />
              </div>

              <label className={styles.remember}>
                <input type="checkbox" name="remember" />
                <span>আমাকে লগইন অবস্থায় রাখুন</span>
              </label>

              <button
  type="submit"
  className={styles.submitButton}
  disabled={loading}
>
  {loading ? "লগইন হচ্ছে..." : "লগইন"}
</button>

              {notice && (
                <p className={styles.notice} role="status">
                  {notice}
                </p>
              )}

              <p className={styles.signupPrompt}>
                অ্যাকাউন্ট নেই? <Link href="/signup">নতুন অ্যাকাউন্ট তৈরি করুন</Link>
              </p>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
