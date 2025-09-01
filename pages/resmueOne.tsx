import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div style={{
      maxWidth: "900px",
      margin: "0 auto",
      fontFamily: "sans-serif",
      fontSize: "14px",
      color: "#000",
      backgroundColor: "#fff",
      padding: "20px"
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <h1 style={{ fontSize: "18px", fontWeight: "bold", margin: "0" }}>AJAY VEER SINGH CHOUDHRY</h1>
          <p style={{ margin: "0" }}>Sr. Manager, HRBP, Swiggy</p>
        </div>
        <div style={{ textAlign: "right" }}>
          <p style={{ margin: "0" }}><strong>Mobile:</strong> <span style={{ color: "#3b82f6" }}> 7983151059</span></p>
          <p style={{ margin: "0" }}><strong>Email:</strong> <span style={{ color: "#3b82f6" }}>ajveer.choudhry@gmail.com</span></p>
          <p style={{ margin: "0" }}>
            <strong>LinkedIn:</strong>{" "}
            <a
              href="https://www.linkedin.com/in/ajay-veer"
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: "none", color: "#3b82f6" }}
            >
              https://www.linkedin.com/in/ajay-veer
            </a>
          </p>
        </div>
      </div>

      {/* PROFESSIONAL SUMMARY*/}
      <div style={{ marginTop: "16px" }}>
        <div style={{ border: "1px solid #000" }}>
          <div style={{
            backgroundColor: "#d1d5db",
            padding: "8px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontWeight: "bold"
          }}>
            <p>PROFESSIONAL SUMMARY</p>
          </div>
        </div>

        <div style={{
          display: "flex",
          justifyContent: "center",
          border: "1px solid #000",
          borderTop: "none",
          alignItems: "stretch",
          padding: "8px",
        }}>

          <p>Innovative Software Engineer with expertise in full-stack development, debugging, and application optimization. Proven ability to deliver scalable, high-quality solutions for diverse industries, including NGO projects. Adept at collaborating with stakeholders, automating processes, and providing technical training to drive operational efficiency.
          </p>
        </div>
      </div>
      {/* Section Title */}
      <div style={{ marginTop: "16px" }}>
        <div style={{ border: "1px solid #000" }}>
          <div style={{
            backgroundColor: "#d1d5db",
            padding: "8px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #000",
            fontWeight: "bold"
          }}>
            <p>PROFESSIONAL EXPERIENCE</p><p>62 months</p>
          </div>
          <div style={{
            backgroundColor: "#d1d5db",
            padding: "4px 8px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontWeight: "bold"
          }}>
            <p>Swiggy, Sr. Manager (HRBP)</p><p>Aug '22, Present</p>
          </div>
        </div>

        <div style={{
          display: "flex",
          justifyContent: "center",
          border: "1px solid #000",
          borderTop: "none",
          alignItems: "stretch"
        }}>
          <div style={{
            width: "20%",
            padding: "8px",
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            gap: "8px"
          }}>
            <p>Sr. Manager (HRBP)</p>
            <p>Projects & Responsibilities</p>
          </div>

          <ul style={{
            listStyleType: "disc",
            padding: "8px",
            paddingLeft: "24px",
            width: "80%",
            borderLeft: "1px solid #000",
            margin: "0"
          }}>
            <li style={{ marginBottom: "4px" }}>
              Performance management for 270+ employees across Central Functions
              and DineOut BU...
            </li>
            <li style={{ marginBottom: "4px" }}>
              Achieved 100%+ staffing for DineOut within 3 months...
            </li>
            <li style={{ marginBottom: "4px" }}>Conducted Organizational Diagnosis...</li>
            <li>Developed a learning calendar...</li>
          </ul>
        </div>
        <div style={{
          display: "flex",
          justifyContent: "center",
          border: "1px solid #000",
          borderTop: "none",
          alignItems: "stretch"
        }}>
          <div style={{
            width: "20%",
            padding: "8px",
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            gap: "8px"
          }}>
            <p>Manager, Future of Work</p>
            <p>Projects & Responsibilities</p>
          </div>

          <ul style={{
            listStyleType: "disc",
            padding: "8px",
            paddingLeft: "24px",
            width: "80%",
            borderLeft: "1px solid #000",
            margin: "0"
          }}>
            <li style={{ marginBottom: "4px" }}>
              priorities and driving organization-wide adoption.
            </li>
            <li style={{ marginBottom: "4px" }}>
              New-joiners immersion:Worked with HR shared service team and HRBPs to improve new-joiners experience.
              Improved new joiners ex metrics: Day7 from 4.11 to 4.37, and Day 45: 4.45 to 4.60
            </li>
            <li style={{ marginBottom: "4px" }}>Conducted Organizational Diagnosis...</li>
            <li>Developed a learning calendar...</li>
          </ul>
        </div>
      </div>




      <div style={{ marginTop: "16px" }}>
        <div style={{
          backgroundColor: "#d1d5db",
          padding: "8px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid #000",
          fontWeight: "bold"
        }}>
          <p>PROFESSIONAL EXPERIENCE</p><p>62 months</p>
        </div>

        <div style={{
          display: "flex",
          justifyContent: "center",
          border: "1px solid #000",
          borderTop: "none",
          alignItems: "stretch"
        }}>
          <div style={{
            width: "20%",
            padding: "8px",
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            gap: "8px"
          }}>
            <p>Sr. Manager (HRBP)</p>
            <p>Projects & Responsibilities</p>
          </div>

          <ul style={{
            listStyleType: "disc",
            padding: "8px",
            paddingLeft: "24px",
            width: "80%",
            borderLeft: "1px solid #000",
            margin: "0"
          }}>
            <li style={{ marginBottom: "4px" }}>
              Performance management for 270+ employees across Central Functions
              and DineOut BU...
            </li>
            <li style={{ marginBottom: "4px" }}>
              Achieved 100%+ staffing for DineOut within 3 months...
            </li>
            <li style={{ marginBottom: "4px" }}>Conducted Organizational Diagnosis...</li>
            <li>Developed a learning calendar...</li>
          </ul>
        </div>
      </div>

      {/* ACADEMIC PROFILE */}
      <div style={{ marginTop: "16px" }}>
        <div style={{
          backgroundColor: "#d1d5db",
          padding: "8px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid #000",
          fontWeight: "bold"
        }}>
          <p>ACADEMIC PROFILE</p>
        </div>

        <div style={{ border: "1px solid #000", borderTop: "none" }}>
          {/* M.A. HRM&LR (M.B.A.) */}
          <div style={{ display: "flex", alignItems: "stretch" }}>
            <div style={{ width: "60%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>M.A. HRM&LR (M.B.A.) | Tata Institute of Social Sciences (TISS), Mumbai</p>
            </div>
            <div style={{ width: "20%", padding: "8px", borderRight: "1px solid #000", display: "flex", justifyContent: "center" }}>
              <p>6.8/10 (CGPA)</p>
            </div>
            <div style={{ width: "20%", padding: "8px", display: "flex", justifyContent: "center" }}>
              <p>2020</p>
            </div>
          </div>

          {/* B.Tech. (Mechanical) */}
          <div style={{ display: "flex", alignItems: "stretch", borderTop: "1px solid #000" }}>
            <div style={{ width: "60%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>B.Tech. (Mechanical) | G.B. Pant University, Pantnagar</p>
            </div>
            <div style={{ width: "20%", padding: "8px", borderRight: "1px solid #000", display: "flex", justifyContent: "center" }}>
              <p>7.0/10 (CGPA)</p>
            </div>
            <div style={{ width: "20%", padding: "8px", display: "flex", justifyContent: "center" }}>
              <p>2013</p>
            </div>
          </div>

          {/* Class XII */}
          <div style={{ display: "flex", alignItems: "stretch", borderTop: "1px solid #000" }}>
            <div style={{ width: "60%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>Class XII (CBSE) | Kendriya Vidyalaya No. 1, Bengal Engineering Group, Roorkee</p>
            </div>
            <div style={{ width: "20%", padding: "8px", borderRight: "1px solid #000", display: "flex", justifyContent: "center" }}>
              <p>93.2%</p>
            </div>
            <div style={{ width: "20%", padding: "8px", display: "flex", justifyContent: "center" }}>
              <p>2009</p>
            </div>
          </div>

          {/* Class X */}
          <div style={{ display: "flex", alignItems: "stretch", borderTop: "1px solid #000" }}>
            <div style={{ width: "60%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>Class X (UK State Board) | Kanahiya Lal Dayanand Anglo Vedic Inter College, Roorkee</p>
            </div>
            <div style={{ width: "20%", padding: "8px", borderRight: "1px solid #000", display: "flex", justifyContent: "center" }}>
              <p>81.0%</p>
            </div>
            <div style={{ width: "20%", padding: "8px", display: "flex", justifyContent: "center" }}>
              <p>2007</p>
            </div>
          </div>

          {/* Scholarship */}
          <div style={{ display: "flex", alignItems: "stretch", borderTop: "1px solid #000" }}>
            <div style={{ width: "100%", padding: "8px" }}>
              <p>Recipient, 'CBSE Merit Scholarship' for academic excellence, CBSE, Delhi</p>
            </div>
            <div style={{ width: "20%", padding: "8px", display: "flex", justifyContent: "center" }}>
              <p>2009</p>
            </div>
          </div>
        </div>
      </div>


      {/* CERTIFICATES */}
      <div style={{ marginTop: "16px" }}>
        <div style={{
          backgroundColor: "#d1d5db",
          padding: "8px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid #000",
          fontWeight: "bold"
        }}>
          <p>CERTIFICATES</p>
        </div>

        <div style={{ border: "1px solid #000", borderTop: "none" }}>
          {/* Korn Ferry Leadership Architect */}
          <div style={{ display: "flex", alignItems: "stretch" }}>
            <div style={{ width: "80%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>Korn Ferry Leadership Architect (KFLA) Certification</p>
            </div>
            <div style={{ width: "20%", padding: "8px", display: "flex", justifyContent: "center" }}>
              <p>2021</p>
            </div>
          </div>

          {/* Organization Design */}
          <div style={{ display: "flex", alignItems: "stretch", borderTop: "1px solid #000" }}>
            <div style={{ width: "80%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>Recipient, 'Certification of Completion', Online course- Organization Design, LinkedIn Learning</p>
            </div>
            <div style={{ width: "20%", padding: "8px", display: "flex", justifyContent: "center" }}>
              <p>2020</p>
            </div>
          </div>

          {/* Gamification */}
          <div style={{ display: "flex", alignItems: "stretch", borderTop: "1px solid #000" }}>
            <div style={{ width: "80%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>Recipient, 'Certification of Completion', Online course- Gamification, University of Pennsylvania</p>
            </div>
            <div style={{ width: "20%", padding: "8px", display: "flex", justifyContent: "center" }}>
              <p>2020</p>
            </div>
          </div>

          {/* People Analytics */}
          <div style={{ display: "flex", alignItems: "stretch", borderTop: "1px solid #000" }}>
            <div style={{ width: "80%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>Recipient, 'Certification of Completion', Online course- People Analytics, University of Pennsylvania</p>
            </div>
            <div style={{ width: "20%", padding: "8px", display: "flex", justifyContent: "center" }}>
              <p>2018</p>
            </div>
          </div>
        </div>
      </div>

      {/* internship*/}
      <div style={{ marginTop: "16px" }}>
        <div style={{
          backgroundColor: "#d1d5db",
          padding: "8px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid #000",
          fontWeight: "bold"
        }}>
          <p>INTERNSHIP</p>
        </div>

        <div style={{ border: "1px solid #000", borderTop: "none" }}>
          <div style={{ display: "flex", alignItems: "stretch" }}>
            <div style={{ width: "20%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>VVF India Ltd.</p>
            </div>
            <div style={{ width: "80%", padding: "8px" }}>
              <ul style={{ listStyleType: "disc", paddingLeft: "24px", margin: "0" }}>
                <li>Built decision-making dashboard for H.R. department on POWER BI</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Positions of Responsibility */}

      <div style={{ marginTop: "16px" }}>
        <div style={{
          backgroundColor: "#d1d5db",
          padding: "8px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid #000",
          fontWeight: "bold"
        }}>
          <p>POSITIONS OF RESPONSIBILITY</p>
        </div>

        <div style={{ border: "1px solid #000", borderTop: "none" }}>
          {/* TISS Row 1 */}
          <div style={{ display: "flex", alignItems: "stretch" }}>
            <div style={{ width: "20%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>TISS, Mumbai</p>
            </div>
            <div style={{ width: "60%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>Core-member, Institute's Innovation Council (I.I.C.), TISS</p>
            </div>
            <div style={{ width: "20%", padding: "8px", display: "flex", justifyContent: "center" }}>
              <p>2019-20</p>
            </div>
          </div>

          {/* TISS Row 2 */}
          <div style={{ display: "flex", alignItems: "stretch", borderTop: "1px solid #000" }}>
            <div style={{ width: "20%", padding: "8px", borderRight: "1px solid #000" }}></div>
            <div style={{ width: "60%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>Member, Junior Alumni Committee, TISS</p>
            </div>
            <div style={{ width: "20%", padding: "8px", display: "flex", justifyContent: "center" }}>
              <p>2018-19</p>
            </div>
          </div>

          {/* GB Pant Row 1 */}
          <div style={{ display: "flex", alignItems: "stretch", borderTop: "1px solid #000" }}>
            <div style={{ width: "20%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>G B Pant University</p>
            </div>
            <div style={{ width: "60%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>Member, Science and Literary Bureau (S.L.B.)</p>
            </div>
            <div style={{ width: "20%", padding: "8px", display: "flex", justifyContent: "center" }}>
              <p>2010-13</p>
            </div>
          </div>

          {/* GB Pant Row 2 */}
          <div style={{ display: "flex", alignItems: "stretch", borderTop: "1px solid #000" }}>
            <div style={{ width: "20%", padding: "8px", borderRight: "1px solid #000" }}></div>
            <div style={{ width: "60%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>Member, Society of Automotive Engineers (S.A.E.)</p>
            </div>
            <div style={{ width: "20%", padding: "8px", display: "flex", justifyContent: "center" }}>
              <p>2010-13</p>
            </div>
          </div>
        </div>
      </div>

      {/* Extra Curricular Activities */}
      <div style={{ marginTop: "16px" }}>
        <div style={{
          backgroundColor: "#d1d5db",
          padding: "8px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid #000",
          fontWeight: "bold"
        }}>
          <p>EXTRA CURRICULAR ACTIVITIES</p>
        </div>

        <div style={{ border: "1px solid #000", borderTop: "none" }}>
          {/* Social Work Row 1 */}
          <div style={{ display: "flex", alignItems: "stretch" }}>
            <div style={{ width: "20%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>Social Work</p>
            </div>
            <div style={{ width: "60%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>Recipient, 'B' Certificate, National Service Scheme, Pantnagar</p>
            </div>
            <div style={{ width: "20%", padding: "8px", display: "flex", justifyContent: "center" }}>
              <p>2012</p>
            </div>
          </div>

          {/* Social Work Row 2 */}
          <div style={{ display: "flex", alignItems: "stretch", borderTop: "1px solid #000" }}>
            <div style={{ width: "20%", padding: "8px", borderRight: "1px solid #000" }}></div>
            <div style={{ width: "60%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>Founder, Astitva (NGO), Pantnagar</p>
            </div>
            <div style={{ width: "20%", padding: "8px", display: "flex", justifyContent: "center" }}>
              <p>2012</p>
            </div>
          </div>

          {/* Technical Row 1 */}
          <div style={{ display: "flex", alignItems: "stretch", borderTop: "1px solid #000" }}>
            <div style={{ width: "20%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>Technical & Managerial</p>
            </div>
            <div style={{ width: "60%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>Co-ordinator, Impactathon, problem-solving contest</p>
            </div>
            <div style={{ width: "20%", padding: "8px", display: "flex", justifyContent: "center" }}>
              <p>2019</p>
            </div>
          </div>

          {/* Technical Row 2 */}
          <div style={{ display: "flex", alignItems: "stretch", borderTop: "1px solid #000" }}>
            <div style={{ width: "20%", padding: "8px", borderRight: "1px solid #000" }}></div>
            <div style={{ width: "60%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>Co-ordinator, 'Colosseum', Annual College Festival</p>
            </div>
            <div style={{ width: "20%", padding: "8px", display: "flex", justifyContent: "center" }}>
              <p>2013</p>
            </div>
          </div>

          {/* Social Media Row */}
          <div style={{ display: "flex", alignItems: "stretch", borderTop: "1px solid #000" }}>
            <div style={{ width: "20%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>Social Media</p>
            </div>
            <div style={{ width: "60%", padding: "8px", borderRight: "1px solid #000" }}>
              <p>Started MYTISS TV, TISS, Mumbai</p>
            </div>
            <div style={{ width: "20%", padding: "8px", display: "flex", justifyContent: "center" }}>
              <p>2019</p>
            </div>
          </div>
        </div>
      </div>

      {/* Interests and Hobbies */}
      <div style={{ marginTop: "16px" }}>
        <div style={{
          backgroundColor: "#d1d5db",
          padding: "8px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid #000",
          fontWeight: "bold"
        }}>
          <p>INTERESTS AND HOBBIES</p>
        </div>

        <div style={{ border: "1px solid #000", borderTop: "none", padding: "8px" }}>
          <ul style={{ listStyleType: "disc", paddingLeft: "24px", margin: "0" }}>
            <li style={{ marginBottom: "4px" }}>Reading non-fiction books (Business, psychology, sociology)</li>
            <li>Video shooting and editing</li>
          </ul>
        </div>
      </div>

      {/* Skills Section*/}
      <div style={{ marginTop: "16px" }}>
        <div style={{
          backgroundColor: "#d1d5db",
          padding: "8px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid #000",
          fontWeight: "bold"
        }}>
          <p>SKILLS</p>
        </div>

        <div style={{ border: "1px solid #000", borderTop: "none", padding: "8px" }}>
          <ul style={{ listStyleType: "disc", paddingLeft: "24px", margin: "0" }}>
            <li style={{ marginBottom: "4px" }}>Problem Solving skills</li>
            <li style={{ marginBottom: "4px" }}>Stakeholder Management & Networking Skills</li>
            <li>Digital Analysis (Advanced Excel and PowerBI)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}