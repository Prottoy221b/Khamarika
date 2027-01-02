"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import styles from "./signup.module.css";

const roles = [
  {
    value: "cattle-farmer",
    title: "গরুর খামারি",
    description: "পশু ও দুধের ব্যবস্থাপনা",
    icon: "🐄",
  },
  {
    value: "poultry-farmer",
    title: "পোল্ট্রি খামারি",
    description: "ব্যাচ, খাদ্য ও ডিমের হিসাব",
    icon: "🐔",
  },
  {
    value: "vet",
    title: "প্রাণী চিকিৎসক",
    description: "পশু চিকিৎসা ও পরামর্শ",
    icon: "🩺",
  },
  {
    value: "crop-farmer",
    title: "ফসল চাষি",
    description: "জমি ও ফসলের পরিচর্যা",
    icon: "🌱",
  },
  {
    value: "buyer",
    title: "ক্রেতা / সুপারমার্কেট",
    description: "সরাসরি কৃষকের কাছ থেকে কিনুন",
    icon: "🛒",
  },
  {
    value: "agronomist",
    title: "কৃষিবিদ",
    description: "ফসল ও কৃষি পরামর্শ",
    icon: "🌾",
  },
];

export default function SignupPage() {
  const [selectedRole, setSelectedRole] = useState("cattle-farmer");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  
async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const form = event.currentTarget;

  setLoading(true);
  setNotice("");

  const formData = new FormData(form);

  const roleMap: Record<string, string> = {
    "cattle-farmer": "COW_OWNER",
    "poultry-farmer": "POULTRY_OWNER",
    vet: "VETERINARY_DOCTOR",
    "crop-farmer": "CROP_FARMER",
    buyer: "BUYER_SELLER",
    agronomist: "AGRONOMIST",
  };

  const payload = {
    fullName: String(formData.get("full_name") || "").trim(),
    phone: String(formData.get("phone") || "").trim(),
    password: String(formData.get("password") || ""),
    district: String(formData.get("district") || ""),
    role: roleMap[selectedRole],
  };

  try {
    const response = await fetch(
      "http://localhost:3001/api/auth/register",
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
          : data.message || "Account তৈরি করা যায়নি।"
      );
    }

    form.reset();
    setSelectedRole("cattle-farmer");
    setNotice("অভিনন্দন! Account সফলভাবে তৈরি হয়েছে। এখন Login করুন।");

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
        <Link href="/" className={styles.brand} aria-label="খামারীকা হোমপেজ">
          <Image
            src="/assets/logos/fosol-logo.png"
            alt=""
            width={27}
            height={27}
            className={styles.brandLogo}
          />
          <span>খামারীকা</span>
        </Link>
      </header>

      <div className={styles.signupShell}>
        <aside className={styles.visualPanel}>
          <div className={styles.farmerImage}>
            <Image
              src="/assets/images/hompage_krishok.png"
              alt="সবুজ ফসলের মাঠে একজন কৃষক"
              fill
              priority
              sizes="(max-width: 850px) 100vw, 420px"
              className={styles.farmerPhoto}
            />
          </div>
          <div className={styles.visualText}>
            <h1>
              কৃষির প্রতিটি ধাপে,
              <br />
              আপনার বিশ্বস্ত সাথী।
            </h1>
            <p>
              একটি অ্যাকাউন্টেই আপনার খামার, ফসল, বিশেষজ্ঞের সহায়তা ও নিজের
              বাজার।
            </p>
            <ul>
              <li>সহজ ব্যবস্থাপনা</li>
              <li>সঠিক সময়ে বিশেষজ্ঞের যোগাযোগ</li>
              <li>সরাসরি কৃষক–ক্রেতার সংযোগ</li>
            </ul>
          </div>
        </aside>

        <section className={styles.formPanel}>
          <div className={styles.formHeading}>
            <h2>খামারীকাতে স্বাগতম</h2>
            <p>আপনার পরিচয় দিন, একসাথে এগিয়ে যাই।</p>
            <div className={styles.progress}>
              <span className={styles.activeStep}>১ পরিচয় বাছাই</span>
              <span className={styles.progressLine} />
              <span>২ আপনার তথ্য</span>
              <span className={styles.progressLine} />
              <span>৩ মোবাইল যাচাই</span>
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <fieldset className={styles.roleFieldset}>
              <legend>আপনি কী হিসেবে যুক্ত হতে চান?</legend>
              <div className={styles.roleGrid}>
                {roles.map((role) => (
                  <label
                    key={role.value}
                    className={`${styles.roleCard} ${
                      selectedRole === role.value ? styles.roleSelected : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="user_role"
                      value={role.value}
                      checked={selectedRole === role.value}
                      onChange={() => setSelectedRole(role.value)}
                      required
                    />
                    <span className={styles.roleIcon} aria-hidden="true">
                      {role.icon}
                    </span>
                    <span className={styles.roleContent}>
                      <span className={styles.roleTitle}>{role.title}</span>
                      <span className={styles.roleDescription}>
                        {role.description}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className={styles.field}>
              <label htmlFor="full_name">আপনার নাম</label>
              <input
                id="full_name"
                name="full_name"
                type="text"
                placeholder="সম্পূর্ণ নাম লিখুন"
                autoComplete="name"
                required
              />
            </div>

            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label htmlFor="phone">মোবাইল নম্বর</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="০১XXXXXXXXX"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="district">জেলা</label>
                <select id="district" name="district" defaultValue="" required>
                  <option value="" disabled>
                    আপনার জেলা নির্বাচন করুন
                  </option>
                  <option value="dhaka">ঢাকা</option>
                  <option value="chattogram">চট্টগ্রাম</option>
                  <option value="rajshahi">রাজশাহী</option>
                  <option value="khulna">খুলনা</option>
                </select>
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="password">পাসওয়ার্ড</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="কমপক্ষে ৮ অক্ষর"
                minLength={8}
                autoComplete="new-password"
                required
              />
            </div>

            <label className={styles.terms}>
              <input type="checkbox" name="terms" required />
              <span>আমি ব্যবহারের শর্ত ও গোপনীয়তা নীতিতে সম্মত।</span>
            </label>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={loading}
            >
              {loading ? "অপেক্ষা করুন..." : "অ্যাকাউন্ট তৈরি করুন →"}
            </button>

            {notice && (
              <p className={styles.notice} role="status">
                {notice}
              </p>
            )}

            <p className={styles.loginPrompt}>
              ইতোমধ্যে অ্যাকাউন্ট আছে? <Link href="/login">লগইন করুন</Link>
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}
