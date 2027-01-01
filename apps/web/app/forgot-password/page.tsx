 "use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import styles from "./forgot-password.module.css";

export default function ForgotPasswordPage() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("আপনার নম্বরটি গ্রহণ করা হয়েছে। OTP পাঠানোর সুবিধা চালু করতে Backend ও SMS service যুক্ত করতে হবে।");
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
            <h2>পাসওয়ার্ড ভুলে গেছেন?</h2>
            <p className={styles.description}>
              চিন্তা করবেন না। আপনার অ্যাকাউন্টে যুক্ত মোবাইল নম্বরটি দিন।
              পাসওয়ার্ড পুনরুদ্ধারের পরবর্তী ধাপ জানানো হবে।
            </p>

            <form onSubmit={handleSubmit} className={styles.form}>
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

              <button type="submit" className={styles.submitButton}>
                OTP পাঠান
              </button>

              {notice && (
                <p className={styles.notice} role="status">
                  {notice}
                </p>
              )}

              <p className={styles.backLink}>
                পাসওয়ার্ড মনে পড়েছে? <Link href="/login">লগইন করুন</Link>
              </p>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
