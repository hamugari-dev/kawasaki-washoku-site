import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const menuItems = [
  ['季節のお造り盛り', '1,680円', '市場直送の鮮魚を、香り高い薬味とともに。'],
  ['出汁巻き玉子', '780円', '丁寧に引いた出汁を含ませた、ふっくら仕立て。'],
  ['川崎野菜の炭火焼き', '980円', '旬野菜の甘みを引き出す、香ばしい炭火焼き。'],
  ['黒毛和牛の朴葉焼き', '2,180円', '味噌の香りと肉の旨みを楽しむ看板料理。']
];

const details = [
  ['所在地', '神奈川県川崎市川崎区駅前本町 1-1'],
  ['営業時間', '17:00 - 23:00（L.O. 22:30）'],
  ['定休日', '月曜日'],
  ['平均予算', '4,000円'],
  ['席数', '48席 / 個室あり'],
  ['ご家族向け', 'お子様椅子・食器あり / ベビーカー入店可']
];

function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="form-success" role="status">
        <span>Reservation received</span>
        <h3>ご予約リクエストを受け付けました</h3>
        <p>内容を確認後、店舗からのお電話をもって予約確定となります。</p>
        <button type="button" onClick={() => setSubmitted(false)}>続けて予約する</button>
      </div>
    );
  }

  return (
    <form className="reservation-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          お名前
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          電話番号
          <input name="tel" type="tel" autoComplete="tel" required />
        </label>
        <label>
          ご来店日
          <input name="date" type="date" required />
        </label>
        <label>
          ご来店時間
          <select name="time" defaultValue="" required>
            <option value="" disabled>選択してください</option>
            <option>17:00</option>
            <option>17:30</option>
            <option>18:00</option>
            <option>18:30</option>
            <option>19:00</option>
            <option>19:30</option>
            <option>20:00</option>
          </select>
        </label>
        <label>
          大人
          <select name="adults" defaultValue="2名">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
              <option key={number}>{number}名</option>
            ))}
          </select>
        </label>
        <label>
          お子様
          <select name="children" defaultValue="0名">
            {[0, 1, 2, 3, 4, 5].map((number) => (
              <option key={number}>{number}名</option>
            ))}
          </select>
        </label>
      </div>
      <div className="form-options">
        <label><input type="checkbox" name="privateRoom" /> 個室を希望する</label>
        <label><input type="checkbox" name="childChair" /> お子様椅子を希望する</label>
      </div>
      <label>
        ご要望
        <textarea name="message" rows="4" placeholder="アレルギー、ベビーカーでのご来店、記念日など"></textarea>
      </label>
      <button className="form-submit" type="submit">予約内容を送信する</button>
      <small>送信後、店舗からの折り返し連絡をもって予約確定となります。</small>
    </form>
  );
}

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="旬和処 川崎 結 トップへ">
          <span>旬和処</span>
          <strong>川崎 結</strong>
        </a>
        <nav className="nav" aria-label="メインナビゲーション">
          <a href="#kodawari">こだわり</a>
          <a href="#menu">メニュー</a>
          <a href="#family">ご家族へ</a>
          <a href="#access">アクセス</a>
        </nav>
        <a className="header-cta" href="#reserve">予約する</a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-media" aria-hidden="true">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1800&q=80"
              alt=""
            />
          </div>
          <div className="hero-content">
            <p className="eyebrow">Kawasaki Washoku Izakaya</p>
            <h1>家族で囲む、旬の和食。</h1>
            <p>
              出汁、炭火、鮮魚にこだわった料理を、個室のある落ち着いた空間で。
              小さなお子様からご年配の方まで、三世代で心地よく過ごせる川崎の和食居酒屋です。
            </p>
            <div className="family-badges" aria-label="家族向け設備">
              <span>個室あり</span>
              <span>お子様椅子あり</span>
              <span>ベビーカー歓迎</span>
            </div>
            <div className="hero-actions">
              <a className="primary-button" href="#reserve">家族の席を予約する</a>
              <a className="secondary-button" href="#menu">メニューを見る</a>
            </div>
          </div>
        </section>

        <section className="intro section-band">
          <div>
            <span className="section-kicker">About</span>
            <h2>いつもの夕食も、家族の記念日も。</h2>
          </div>
          <p>
            旬和処 川崎 結は、川崎駅近くの和食居酒屋です。
            客単価4,000円で職人仕立ての料理を気軽に楽しめます。
            周りを気にせず過ごせる個室と、お子様用の椅子や食器をご用意しています。
          </p>
        </section>

        <section className="section" id="kodawari">
          <div className="section-heading">
            <span className="section-kicker">Kodawari</span>
            <h2>こだわり</h2>
          </div>
          <div className="feature-grid">
            <article>
              <img src="https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=900&q=80" alt="鮮魚の料理" />
              <h3>旬魚と出汁</h3>
              <p>毎日仕入れる鮮魚と香りの良い出汁で、幅広い世代に親しまれる味を。</p>
            </article>
            <article>
              <img src="https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=900&q=80" alt="落ち着いた和食の盛り付け" />
              <h3>家族でくつろぐ個室</h3>
              <p>お子様連れでも周りを気にせず、家族の時間をゆったり楽しめます。</p>
            </article>
            <article>
              <img src="https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=900&q=80" alt="家族で楽しめる和食の食卓" />
              <h3>みんなが選べる献立</h3>
              <p>取り分けやすい料理からお子様向けの味付けまで、家族みんなに嬉しい品揃え。</p>
            </article>
          </div>
        </section>

        <section className="section menu-section" id="menu">
          <div className="section-heading">
            <span className="section-kicker">Menu</span>
            <h2>メニュー</h2>
          </div>
          <div className="menu-hero">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1600&q=85"
              alt="旬の食材を使った彩り豊かな和食"
            />
            <div>
              <span>Seasonal selection</span>
              <h3>旬を囲む、結の食卓</h3>
              <p>大皿で取り分けられる料理や、やさしい味の一品も豊富にご用意しています。</p>
            </div>
          </div>
          <div className="menu-layout">
            <div className="menu-copy">
              <h3>おすすめ料理</h3>
              <p>一品料理は780円から。お子様用の小さなうどんやおにぎりもございます。</p>
              <div className="kids-menu">
                <strong>お子様ごはん 680円</strong>
                <span>おにぎり・出汁巻き・唐揚げ・温野菜</span>
              </div>
            </div>
            <div className="menu-list">
              {menuItems.map(([title, price, text]) => (
                <article className="menu-item" key={title}>
                  <div><h3>{title}</h3><p>{text}</p></div>
                  <span>{price}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="family-section" id="family">
          <div className="family-photo">
            <img
              src="https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=1400&q=85"
              alt="家族で囲む食卓"
            />
          </div>
          <div className="family-content">
            <span className="section-kicker">For Families</span>
            <h2>お子様連れのご家族も、どうぞ安心して。</h2>
            <p>ご家族のペースで過ごせるよう、スタッフができる限りお手伝いします。</p>
            <ul>
              <li>扉付き個室をご用意</li>
              <li>お子様椅子・食器・取り皿をご用意</li>
              <li>ベビーカーのまま入店可能</li>
              <li>アレルギーや料理の味付けもご相談可能</li>
            </ul>
          </div>
        </section>

        <section className="section info-section" id="info">
          <div className="section-heading">
            <span className="section-kicker">Information</span>
            <h2>店舗情報</h2>
          </div>
          <dl className="info-list">
            {details.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </section>

        <section className="section access-section" id="access">
          <div className="section-heading">
            <span className="section-kicker">Access</span>
            <h2>アクセス</h2>
          </div>
          <div className="access-layout">
            <div className="map-embed">
              <iframe
                title="旬和処 川崎 結 周辺地図"
                src="https://www.google.com/maps?q=%E5%B7%9D%E5%B4%8E%E9%A7%85&z=16&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="access-copy">
              <h3>川崎駅から徒歩5分。</h3>
              <p>
                神奈川県川崎市川崎区駅前本町1-1。駅から近く、ベビーカーでのご来店にも便利です。
                個室をご希望の場合は、ご予約時にお知らせください。
              </p>
              <a
                className="text-link"
                href="https://www.google.com/maps/search/?api=1&query=%E5%B7%9D%E5%B4%8E%E9%A7%85"
                target="_blank"
                rel="noreferrer"
              >
                Google Mapで開く
              </a>
            </div>
          </div>
        </section>

        <section className="reservation-section" id="reserve">
          <div className="reservation-intro">
            <span className="section-kicker">Reservation</span>
            <h2>ご予約</h2>
            <p>個室やお子様椅子のご希望も、フォームから一緒にお知らせいただけます。</p>
            <a href="tel:044-000-0000">お電話：044-000-0000</a>
          </div>
          <ReservationForm />
        </section>
      </main>

      <footer>
        <p>旬和処 川崎 結</p>
        <small>© 2026 Kawasaki Yui. All rights reserved.</small>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
