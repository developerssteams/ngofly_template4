import { memo } from "react";
import usePage from "../lib/usePage";
import { Link } from "react-router-dom";

function Home() {
  const ref = usePage("home");
  return (
    <div ref={ref} data-page="home">
      <section className="e-hero">
        <img src="/images/schoolgirls.jpg" alt="Smiling schoolgirls holding their textbooks" />
        <div className="w">
          <div className="in">
            <span className="e-k" style={{ color: "#6FD6B5" }}>
              Verified causes · Transparent impact
            </span>
            <h1
              style={{
                fontSize: "clamp(36px,4.1vw,52px)",
                fontWeight: "800",
                lineHeight: "1.08",
                letterSpacing: "-.025em",
                marginTop: "16px",
              }}
            >
              Every person deserves food, shelter and dignity.
            </h1>
            <p style={{ color: "#C5D1DB", fontSize: "15px", lineHeight: "1.7", marginTop: "18px" }}>
              We reach people in need with food, education and a way back to a stable life. Your donation goes straight
              to the cause you choose.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "28px" }}>
              <Link to="/campaigns" className="e-btn">
                Donate Now
              </Link>
              <Link to="/#how" className="e-btn o">
                See how it works
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="w e-quick">
        <div className="box e-cut">
          <b style={{ fontSize: "15px" }}>Quick donate</b>
          <Link to="/campaigns" className="e-amt">
            ₹500
          </Link>
          <Link to="/campaigns" className="e-amt">
            ₹1,000
          </Link>
          <Link to="/campaigns" className="e-amt">
            ₹2,500
          </Link>
          <Link to="/campaigns" className="e-amt">
            ₹5,000
          </Link>
          <Link to="/campaigns" className="e-btn d" style={{ marginLeft: "auto" }}>
            Choose a campaign →
          </Link>
          <span className="e-mu" style={{ flex: "1 1 100%", fontSize: "13px" }}>
            80G tax receipt · Secure payments · Regular impact updates
          </span>
        </div>
      </section>
      <section className="w" style={{ paddingTop: "44px" }}>
        <div className="e-stat">
          <div>
            <b>12,500+</b>
            <span className="e-mu">Lives impacted</span>
          </div>
          <div>
            <b>3.2 lakh+</b>
            <span className="e-mu">Meals served</span>
          </div>
          <div>
            <b>48+</b>
            <span className="e-mu">Campaigns completed</span>
          </div>
          <div>
            <b>260+</b>
            <span className="e-mu">Volunteers</span>
          </div>
        </div>
      </section>
      <section className="e-sec">
        <div className="w">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "16px",
            }}
          >
            <div>
              <span className="e-k">Featured campaigns</span>
              <h2 className="e-h">Urgent needs you can support today</h2>
            </div>
            <Link to="/campaigns" className="e-btn d">
              View all campaigns
            </Link>
          </div>
          <div className="e-g3" style={{ marginTop: "36px" }}>
            <div className="e-camp e-cut">
              <div className="im">
                <img src="/images/grain-hands.jpg" alt="Food and learning for children in need" />
                <span>Food</span>
              </div>
              <div className="bd">
                <h3>Food and learning for children in need</h3>
                <div className="e-bar">
                  <i style={{ width: "60%" }}></i>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12.5px" }} className="e-mu">
                  <span>
                    <b style={{ color: "#17212B" }}>₹1,80,000</b> of ₹3,00,000
                  </span>
                  <span>60%</span>
                </div>
              </div>
              <div className="e-ftr">
                <span>214 donors</span>
                <Link to="/campaigns" style={{ fontWeight: "700", color: "#6FD6B5" }}>
                  Donate →
                </Link>
              </div>
            </div>
            <div className="e-camp e-cut">
              <div className="im">
                <img src="/images/tree-plantation.jpg" alt="Plant a tree with every child in our community" />
                <span>Environment</span>
              </div>
              <div className="bd">
                <h3>Plant a tree with every child in our community</h3>
                <div className="e-bar">
                  <i style={{ width: "45%" }}></i>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12.5px" }} className="e-mu">
                  <span>
                    <b style={{ color: "#17212B" }}>₹67,500</b> of ₹1,50,000
                  </span>
                  <span>45%</span>
                </div>
              </div>
              <div className="e-ftr">
                <span>96 donors</span>
                <Link to="/campaigns" style={{ fontWeight: "700", color: "#6FD6B5" }}>
                  Donate →
                </Link>
              </div>
            </div>
            <div className="e-camp e-cut">
              <div className="im">
                <img src="/images/unity-globe.jpg" alt="Join hands for our community relief fund" />
                <span>Disaster relief</span>
              </div>
              <div className="bd">
                <h3>Join hands for our community relief fund</h3>
                <div className="e-bar">
                  <i style={{ width: "55%" }}></i>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12.5px" }} className="e-mu">
                  <span>
                    <b style={{ color: "#17212B" }}>₹2,75,000</b> of ₹5,00,000
                  </span>
                  <span>55%</span>
                </div>
              </div>
              <div className="e-ftr">
                <span>158 donors</span>
                <Link to="/campaigns" style={{ fontWeight: "700", color: "#6FD6B5" }}>
                  Donate →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="e-sec" style={{ background: "#fff" }}>
        <div className="w">
          <span className="e-k">Our services</span>
          <h2 className="e-h">Where your support goes</h2>
          <div className="e-srv" style={{ marginTop: "26px" }}>
            <div className="r">
              <img className="e-cut" src="/images/grain-hands.jpg" alt="Food distribution" />
              <div>
                <h3 style={{ fontSize: "16px", fontWeight: "700" }}>Food distribution</h3>
                <p className="e-mu" style={{ fontSize: "12.5px", marginTop: "6px" }}>
                  Ration kits and fresh meals for families and children who would otherwise go hungry.
                </p>
              </div>
              <i>01</i>
            </div>
            <div className="r">
              <img className="e-cut" src="/images/outdoor-class.jpg" alt="Education support" />
              <div>
                <h3 style={{ fontSize: "16px", fontWeight: "700" }}>Education support</h3>
                <p className="e-mu" style={{ fontSize: "12.5px", marginTop: "6px" }}>
                  Free daily classes for children who cannot reach or afford a school.
                </p>
              </div>
              <i>02</i>
            </div>
            <div className="r">
              <img className="e-cut" src="/images/schoolgirls.jpg" alt="Girl child education" />
              <div>
                <h3 style={{ fontSize: "16px", fontWeight: "700" }}>Girl child education</h3>
                <p className="e-mu" style={{ fontSize: "12.5px", marginTop: "6px" }}>
                  Books, uniforms and fees so that girls stay in school and finish their studies.
                </p>
              </div>
              <i>03</i>
            </div>
            <div className="r">
              <img className="e-cut" src="/images/open-class.jpg" alt="Community learning centres" />
              <div>
                <h3 style={{ fontSize: "16px", fontWeight: "700" }}>Community learning centres</h3>
                <p className="e-mu" style={{ fontSize: "12.5px", marginTop: "6px" }}>
                  Open-air and village classrooms run by trained local volunteers.
                </p>
              </div>
              <i>04</i>
            </div>
            <div className="r">
              <img className="e-cut" src="/images/women-group.jpg" alt="Women empowerment" />
              <div>
                <h3 style={{ fontSize: "16px", fontWeight: "700" }}>Women empowerment</h3>
                <p className="e-mu" style={{ fontSize: "12.5px", marginTop: "6px" }}>
                  Self-help groups, skill training and savings support that help women earn independently.
                </p>
              </div>
              <i>05</i>
            </div>
            <div className="r">
              <img className="e-cut" src="/images/tree-plantation.jpg" alt="Tree plantation" />
              <div>
                <h3 style={{ fontSize: "16px", fontWeight: "700" }}>Tree plantation</h3>
                <p className="e-mu" style={{ fontSize: "12.5px", marginTop: "6px" }}>
                  Plantation drives with children that make neighbourhoods greener and healthier.
                </p>
              </div>
              <i>06</i>
            </div>
          </div>
        </div>
      </section>
      <section className="e-sec" id="how">
        <div className="w">
          <span className="e-k">How it works</span>
          <h2 className="e-h">Four simple steps to make an impact</h2>
          <div className="e-steps">
            <div>
              <b>STEP 01</b>
              <h3 style={{ fontSize: "16.5px", fontWeight: "700", marginTop: "8px" }}>Find your cause</h3>
              <p className="e-mu" style={{ fontSize: "12.5px", marginTop: "8px" }}>
                Browse verified campaigns and pick the one closest to your heart.
              </p>
            </div>
            <div>
              <b>STEP 02</b>
              <h3 style={{ fontSize: "16.5px", fontWeight: "700", marginTop: "8px" }}>Make your donation</h3>
              <p className="e-mu" style={{ fontSize: "12.5px", marginTop: "8px" }}>
                Pay securely by UPI, card or net banking and get your 80G receipt.
              </p>
            </div>
            <div>
              <b>STEP 03</b>
              <h3 style={{ fontSize: "16.5px", fontWeight: "700", marginTop: "8px" }}>We deliver the help</h3>
              <p className="e-mu" style={{ fontSize: "12.5px", marginTop: "8px" }}>
                Our team takes your support to the people who need it on the ground.
              </p>
            </div>
            <div>
              <b>STEP 04</b>
              <h3 style={{ fontSize: "16.5px", fontWeight: "700", marginTop: "8px" }}>See your impact</h3>
              <p className="e-mu" style={{ fontSize: "12.5px", marginTop: "8px" }}>
                Receive photos and updates showing exactly what your donation did.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="e-sec" style={{ background: "#fff" }}>
        <div className="w e-ab">
          <div className="pics">
            <img
              className="e-cut"
              src="/images/volunteer-reading.jpg"
              alt="Volunteer reading a book with a group of children"
            />
            <img src="/images/outdoor-class.jpg" alt="Teacher with children at an outdoor class" />
          </div>
          <div>
            <span className="e-k">Who we are</span>
            <h2 className="e-h">Built on trust, run with full transparency</h2>
            <p className="e-mu" style={{ marginTop: "18px" }}>
              We began as a handful of volunteers serving hot meals on weekends. Today we run food drives, open-air
              classes and women's self-help groups in the neighbourhoods that need them most. We believe giving should
              be simple and honest, so every campaign is verified and every rupee is accounted for.
            </p>
            <div className="e-fe">
              <div>
                <b>Verified causes</b>
                <span className="e-mu" style={{ fontSize: "12.5px" }}>
                  Each campaign is checked before it goes live.
                </span>
              </div>
              <div>
                <b>80G tax benefit</b>
                <span className="e-mu" style={{ fontSize: "12.5px" }}>
                  Instant receipt for your tax deduction.
                </span>
              </div>
              <div>
                <b>Live impact updates</b>
                <span className="e-mu" style={{ fontSize: "12.5px" }}>
                  Photos and reports from the field.
                </span>
              </div>
              <div>
                <b>Secure giving</b>
                <span className="e-mu" style={{ fontSize: "12.5px" }}>
                  Trusted payment gateway, safe checkout.
                </span>
              </div>
            </div>
            <Link to="/about" className="e-btn d">
              Know more about us
            </Link>
          </div>
        </div>
      </section>
      <section className="e-sec" style={{ background: "#2C3E50", color: "#fff" }}>
        <div className="w">
          <span className="e-k" style={{ color: "#6FD6B5" }}>
            Monthly giving
          </span>
          <h2 className="e-h">Become a monthly hero for a child</h2>
          <p style={{ color: "#C5D1DB", lineHeight: "1.7", marginTop: "16px", maxWidth: "600px" }}>
            A small gift every month lets us plan food and classes in advance. Pick a plan, change or cancel it any
            time.
          </p>
          <div className="e-plans">
            <div className="e-plan e-cut">
              <div className="top">Supporter</div>
              <div className="bd">
                <b>
                  ₹500<span style={{ fontSize: "12.5px", fontWeight: "500", color: "#4A5B6B" }}> / month</span>
                </b>
                <span className="e-mu" style={{ fontSize: "12.5px", minHeight: "44px" }}>
                  Ration support for one child
                </span>
                <Link to="/campaigns" className="e-btn d">
                  Start giving
                </Link>
              </div>
            </div>
            <div className="e-plan e-cut">
              <div className="top">Sustainer</div>
              <div className="bd">
                <b>
                  ₹1,000<span style={{ fontSize: "12.5px", fontWeight: "500", color: "#4A5B6B" }}> / month</span>
                </b>
                <span className="e-mu" style={{ fontSize: "12.5px", minHeight: "44px" }}>
                  Ration and a school kit for one child
                </span>
                <Link to="/campaigns" className="e-btn d">
                  Start giving
                </Link>
              </div>
            </div>
            <div className="e-plan e-cut">
              <div className="top">Champion</div>
              <div className="bd">
                <b>
                  ₹2,500<span style={{ fontSize: "12.5px", fontWeight: "500", color: "#4A5B6B" }}> / month</span>
                </b>
                <span className="e-mu" style={{ fontSize: "12.5px", minHeight: "44px" }}>
                  Food and classes for a small group
                </span>
                <Link to="/campaigns" className="e-btn d">
                  Start giving
                </Link>
              </div>
            </div>
            <div className="e-plan e-cut">
              <div className="top">Guardian</div>
              <div className="bd">
                <b>
                  ₹5,000<span style={{ fontSize: "12.5px", fontWeight: "500", color: "#4A5B6B" }}> / month</span>
                </b>
                <span className="e-mu" style={{ fontSize: "12.5px", minHeight: "44px" }}>
                  A full month of one open class
                </span>
                <Link to="/campaigns" className="e-btn d">
                  Start giving
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="e-sec">
        <div className="w">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "16px",
            }}
          >
            <div>
              <span className="e-k">Our donors</span>
              <h2 className="e-h">
                People who made it possible <small className="smp">sample</small>
              </h2>
            </div>
            <div style={{ display: "flex", gap: "14px" }}>
              <div style={{ background: "#fff", padding: "14px 20px", borderLeft: "5px solid #6FD6B5" }}>
                <b style={{ fontSize: "18.5px" }}>1,840+</b>
                <div className="e-mu" style={{ fontSize: "13px" }}>
                  Total donors
                </div>
              </div>
              <div style={{ background: "#2C3E50", color: "#fff", padding: "14px 20px" }}>
                <b style={{ fontSize: "18.5px" }}>₹38.6 lakh</b>
                <div style={{ fontSize: "13px", color: "#C5D1DB" }}>Raised so far</div>
              </div>
            </div>
          </div>
          <div style={{ overflowX: "auto", marginTop: "32px" }}>
            <table className="e-tbl">
              <thead>
                <tr>
                  <th>Donor</th>
                  <th>Campaign</th>
                  <th>When</th>
                  <th style={{ textAlign: "right" }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <b>Anonymous donor</b>
                  </td>
                  <td className="e-mu">Food and learning</td>
                  <td className="e-mu">Today</td>
                  <td style={{ textAlign: "right" }}>
                    <b>₹500</b>
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>Priya S.</b>
                  </td>
                  <td className="e-mu">Plant a tree</td>
                  <td className="e-mu">Yesterday</td>
                  <td style={{ textAlign: "right" }}>
                    <b>₹2,500</b>
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>Rahul M.</b>
                  </td>
                  <td className="e-mu">Relief fund</td>
                  <td className="e-mu">2 days ago</td>
                  <td style={{ textAlign: "right" }}>
                    <b>₹1,100</b>
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>Anonymous donor</b>
                  </td>
                  <td className="e-mu">Open-air classes</td>
                  <td className="e-mu">3 days ago</td>
                  <td style={{ textAlign: "right" }}>
                    <b>₹251</b>
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>Sunita D.</b>
                  </td>
                  <td className="e-mu">School kits for girls</td>
                  <td className="e-mu">Last week</td>
                  <td style={{ textAlign: "right" }}>
                    <b>₹5,000</b>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="e-sec" style={{ background: "#E9EEF0" }}>
        <div className="w">
          <span className="e-k">Donor stories</span>
          <h2 className="e-h">
            What our donors say <small className="smp">sample</small>
          </h2>
          <div className="e-q">
            <figure className="big e-cut">
              <blockquote>
                I sponsor a school kit every month. The photos and the receipt reach me on time, every time.
              </blockquote>
              <figcaption>
                Anita R. <span style={{ fontWeight: "400", opacity: ".75" }}>· Jaipur</span>
              </figcaption>
            </figure>
            <figure className="e-cut">
              <blockquote>
                We donated on my father's birthday. The team shared pictures from the food drive the same week.
              </blockquote>
              <figcaption>
                Vikram J. <span style={{ fontWeight: "400", opacity: ".75" }}>· Pune</span>
              </figcaption>
            </figure>
            <figure className="e-cut">
              <blockquote>
                Small amount, but I can see exactly where it went. That is why I keep giving here.
              </blockquote>
              <figcaption>
                Meera K. <span style={{ fontWeight: "400", opacity: ".75" }}>· Delhi</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="ip-sec ip-tint mb-sec" id="member-plan">
        <div className="w">
          <div className="mb-head">
            <span className="ip-ey">Membership plan</span>
            <h2>Pick a plan and start your journey</h2>
          </div>
          <div className="mb-card">
            <img src="/images/unity-globe.jpg" alt="Hands joined around a globe" />
            <div className="mb-txt">
              <h3>Be a part of change with our membership plans</h3>
              <p>
                When you join as a member, you don't just support us financially. You become a part of our mission to
                bring positive change in society. Your membership helps us run projects, support underprivileged
                communities and continue our efforts for a better tomorrow. Select a plan that suits you and walk with
                us on this journey of hope and impact.
              </p>
              <Link to="/membership" className="ip-btn">
                Explore Plan &nbsp;→
              </Link>
              <span className="mb-no" aria-hidden="true">
                01
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="e-nl">
        <div className="w">
          <h2
            style={{
              flex: "1 1 380px",
              fontSize: "clamp(18px,2.1vw,26px)",
              fontWeight: "800",
              letterSpacing: "-.02em",
            }}
          >
            Get impact stories and new campaigns in your inbox.
          </h2>
          <form style={{ flex: "1 1 360px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <label htmlFor="nl" style={{ position: "absolute", left: "-9999px" }}>
              Email address
            </label>
            <input id="nl" type="email" placeholder="name@email.com" />
            <button
              type="button"
              className="e-btn d"
              style={{ border: "0", cursor: "pointer", fontFamily: "inherit", minHeight: "50px" }}
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default memo(Home);
