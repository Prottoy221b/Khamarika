
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./dashboard.module.css";

type User = {
  id: string;
  fullName: string;
  phone: string;
  email: string | null;
  district: string;
  role: string;
  isVerified: boolean;
  isActive: boolean;
};

const roleNames: Record<string, string> = {
  CROP_FARMER: "ফসল চাষি",
  VETERINARY_DOCTOR: "প্রাণী চিকিৎসক",
  AGRONOMIST: "কৃষিবিদ",
  COW_OWNER: "গরুর খামারি",
  POULTRY_OWNER: "পোল্ট্রি খামারি",
  BUYER_SELLER: "ক্রেতা / বিক্রেতা",
};

const tasks = [
  { title: "টমেটোর পাতায় দাগ", detail: "রোগ পর্যবেক্ষণ ও প্রয়োজনীয় ব্যবস্থা", color: "gold" },
  { title: "ধানের জমিতে সেচ", detail: "জমির আর্দ্রতা পরীক্ষা", color: "green" },
  { title: "আলুর পরিচর্যা", detail: "সার ও পরিচর্যার কাজ", color: "green" },
];

const farms = [
  { name: "আমার মাঠ - ০১", area: "৬ বিঘা", crop: "গ্রীষ্মকালীন ধান", status: "সুস্থ", next: "সেচ ও আগাছা" },
  { name: "টমেটো - ০২", area: "৩ বিঘা", crop: "টমেটো ও বেগুন", status: "পর্যবেক্ষণ", next: "কৃষি বিশেষজ্ঞের পরামর্শ" },
  { name: "আলু - ০৩", area: "২ বিঘা", crop: "আলু চাষ", status: "সুস্থ", next: "পরিচর্যা ও সার" },
  { name: "সবজি বাগান", area: "পরিকল্পিত", crop: "মৌসুমি সবজি", status: "পরিকল্পিত", next: "বীজ বপন" },
];

const months = [
  { name: "জানু", height: 28 },
  { name: "ফেব্রু", height: 44 },
  { name: "মার্চ", height: 38 },
  { name: "এপ্রিল", height: 65 },
  { name: "মে", height: 54 },
  { name: "জুন", height: 78 },
  { name: "জুলাই", height: 23 },
];

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfile() {
      const token = sessionStorage.getItem("khamarika_access_token");

      if (!token) {
        router.replace("/login");
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:3001/api/auth/profile",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          sessionStorage.removeItem("khamarika_access_token");
          router.replace("/login");
          return;
        }

        setUser(data.user);
      } catch {
        setError("Server-এর সঙ্গে যোগাযোগ করা যাচ্ছে না। Backend চালু আছে কি না দেখুন।");
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [router]);

  function handleLogout() {
    sessionStorage.removeItem("khamarika_access_token");
    router.replace("/login");
  }

  if (loading) {
    return (
      <main className={styles.loading}>
        <p>আপনার Dashboard প্রস্তুত হচ্ছে...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className={styles.loading}>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          আবার চেষ্টা করুন
        </button>
      </main>
    );
  }

  if (!user) return null;

  const isCropFarmer = user.role === "CROP_FARMER";

  return (
    <main className={styles.dashboard}>
      <aside className={styles.sidebar}>
        <Link href="/" className={styles.brand}>
          <span>🌱</span> খামারীকা
        </Link>

        <div className={styles.userMini}>
          <strong>{user.fullName}</strong>
          <span>{roleNames[user.role] || user.role}</span>
        </div>

        <nav className={styles.navigation}>
          <span className={styles.navLabel}>MENU</span>

          <Link href="/dashboard" className={styles.activeLink}>
            <span>▦</span> ড্যাশবোর্ড
          </Link>

          <Link href="/dashboard/farm">
            <span>🌱</span> আমার খামার
          </Link>

          <Link href="/dashboard/health">
            <span>⌁</span> রোগ ও স্বাস্থ্য
          </Link>

          <Link href="/dashboard/experts">
            <span>♙</span> বিশেষজ্ঞ খুঁজুন
          </Link>

          <Link href="/dashboard/marketplace">
            <span>♧</span> কৃষকের বাজার
          </Link>

          <Link href="/dashboard/services">
            <span>＋</span> আরও ও সেবা
          </Link>

          <Link href="/dashboard/reports">
            <span>▤</span> হিসাব ও রিপোর্ট
          </Link>
        </nav>

        <div className={styles.helpCard}>
          <strong>সহায়তা প্রয়োজন?</strong>
          <p>আপনার খামার ব্যবস্থাপনায় কোনো সমস্যা হচ্ছে?</p>
          <Link href="/dashboard/experts">যোগাযোগ করুন →</Link>
        </div>

        <div className={styles.sidebarBottom}>
          <Link href="/dashboard/profile">⚙️ সেটিংস ও অ্যাকাউন্ট</Link>
          <button onClick={handleLogout}>↪ লগ আউট</button>
        </div>
      </aside>

      <section className={styles.mainContent}>
        <header className={styles.topbar}>
          <div className={styles.mobileBrand}>🌱 খামারীকা</div>

          <div className={styles.searchBox}>
            <span>⌕</span>
            <input placeholder="খামার, ফসল বা বিশেষজ্ঞ খুঁজুন..." />
          </div>

          <div className={styles.topActions}>
            <span className={styles.location}>📍 {user.district}, বাংলাদেশ</span>
            <button className={styles.notification} aria-label="Notifications">♧</button>
            <Link href="/dashboard/profile" className={styles.profileLink}>
              {user.fullName}
              <span>⌄</span>
            </Link>
          </div>
        </header>

        <div className={styles.content}>
          <div className={styles.breadcrumb}>ড্যাশবোর্ড / {roleNames[user.role]}</div>

          <section className={styles.pageHeading}>
            <div>
              <h1>{isCropFarmer ? "ফসলের প্রতিটি ধাপ, হাতের মুঠোয়" : `স্বাগতম, ${user.fullName}!`}</h1>
              <p>জমি, পরিচর্যা ও খামারের হিসাব রাখুন এক জায়গায়।</p>
            </div>

            <Link href="/dashboard/farm" className={styles.addButton}>
              ＋ নতুন ফসল যোগ করুন
            </Link>
          </section>

          <section className={styles.statsGrid}>
            <article className={`${styles.statCard} ${styles.primaryStat}`}>
              <span>মোট জমি</span>
              <strong>১২ বিঘা</strong>
              <small>মোট নিবন্ধিত জমি</small>
            </article>

            <article className={styles.statCard}>
              <span>চলমান ফসল</span>
              <strong>৩ প্রকার</strong>
              <small>ধান, টমেটো ও আলু</small>
            </article>

            <article className={styles.statCard}>
              <span>আবেদনের অবস্থা</span>
              <strong>৮ টি</strong>
              <small>চলমান ও সম্পন্ন আবেদন</small>
            </article>

            <article className={styles.statCard}>
              <span>মৌসুমি খরচ</span>
              <strong>৳ ৬২,৫০০</strong>
              <small>নির্ধারিত বাজেটের ৭৫%</small>
            </article>
          </section>

          <section className={styles.middleGrid}>
            <article className={styles.panel}>
              <div className={styles.panelHeading}>
                <div>
                  <h2>মৌসুমের খরচের চিত্র</h2>
                  <p>মাসভিত্তিক খরচের তুলনা</p>
                </div>
                <span className={styles.period}>এই বছর⌄</span>
              </div>

              <div className={styles.chart}>
                <div className={styles.chartLines}>
                  <span>১০</span>
                  <span>৮</span>
                  <span>৬</span>
                  <span>৪</span>
                  <span>২</span>
                </div>

                <div className={styles.bars}>
                  {months.map((month, index) => (
                    <div className={styles.barColumn} key={month.name}>
                      <div
                        className={`${styles.bar} ${index === 6 ? styles.lastBar : ""}`}
                        style={{ height: `${month.height}%` }}
                      />
                      <span>{month.name}</span>
                    </div>
                  ))}
                </div>
              </div>
              <small className={styles.demoNote}>* প্রদর্শিত চার্টটি নমুনা তথ্য দিয়ে তৈরি।</small>
            </article>

            <article className={styles.panel}>
              <div className={styles.panelHeading}>
                <div>
                  <h2>আজকের করণীয়</h2>
                  <p>আপনার দৈনন্দিন কাজ</p>
                </div>
              </div>

              <div className={styles.taskList}>
                {tasks.map((task) => (
                  <div className={styles.task} key={task.title}>
                    <span className={`${styles.taskDot} ${styles[task.color]}`} />
                    <div>
                      <strong>{task.title}</strong>
                      <small>{task.detail}</small>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <section className={styles.panel}>
            <div className={styles.panelHeading}>
              <div>
                <h2>আপনার জমি ও ফসল</h2>
                <p>আপনার নিবন্ধিত জমির সংক্ষিপ্ত বিবরণ</p>
              </div>
              <Link href="/dashboard/farm" className={styles.seeAll}>সব দেখুন →</Link>
            </div>

            <div className={styles.tableWrap}>
              <table className={styles.farmTable}>
                <thead>
                  <tr>
                    <th>ফসল / মাঠ</th>
                    <th>জমির পরিমাণ</th>
                    <th>বর্তমান ফসল</th>
                    <th>অবস্থা</th>
                    <th>পরবর্তী কাজ</th>
                  </tr>
                </thead>
                <tbody>
                  {farms.map((farm) => (
                    <tr key={farm.name}>
                      <td><strong>{farm.name}</strong></td>
                      <td>{farm.area}</td>
                      <td>{farm.crop}</td>
                      <td>
                        <span className={`${styles.status} ${
                          farm.status === "সুস্থ"
                            ? styles.healthy
                            : farm.status === "পর্যবেক্ষণ"
                            ? styles.warning
                            : styles.planned
                        }`}>
                          {farm.status}
                        </span>
                      </td>
                      <td>{farm.next}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <small className={styles.demoNote}>* জমি ও ফসলের তথ্য আপাতত নমুনা।</small>
          </section>

          <footer className={styles.footer}>
            <span>KHAMARIKA — আপনার কৃষি, আপনার সম্ভাবনা।</span>
            <span>
              {user.isVerified ? "যাচাইকৃত অ্যাকাউন্ট" : "ফোন যাচাই বাকি"}
              {" · "}
              {user.isActive ? "সক্রিয়" : "নিষ্ক্রিয়"}
            </span>
          </footer>
        </div>
      </section>
    </main>
  );
}
