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
    <div className={`max-w-4xl mx-auto font-sans text-sm text-black bg-white p-5 ${geistSans.variable} ${geistMono.variable}`}>
      {/* Header */}
      <div className="flex justify-between">
        <div>
          <h1 className="text-lg font-bold m-0">AJAY VEER SINGH CHOUDHRY</h1>
          <p className="m-0">Sr. Manager, HRBP, Swiggy</p>
        </div>
        <div className="text-right">
          <p className="m-0"><strong>Mobile:</strong> <span className="text-blue-500"> 7983151059</span></p>
          <p className="m-0"><strong>Email:</strong> <span className="text-blue-500">ajveer.choudhry@gmail.com</span></p>
          <p className="m-0">
            <strong>LinkedIn:</strong>{" "}
            <a
              href="https://www.linkedin.com/in/ajay-veer"
              target="_blank"
              rel="noreferrer"
              className="no-underline text-blue-500"
            >
              https://www.linkedin.com/in/ajay-veer
            </a>
          </p>
        </div>
      </div>

      {/* PROFESSIONAL SUMMARY*/}
      <div className="mt-4">
        <div className="border border-black">
          <div className="bg-gray-300 p-2 flex justify-between items-center font-bold">
            <p>PROFESSIONAL SUMMARY</p>
          </div>
        </div>

        <div className="flex justify-center border border-black border-t-0 items-stretch p-2">
          <p>Innovative Software Engineer with expertise in full-stack development, debugging, and application optimization. Proven ability to deliver scalable, high-quality solutions for diverse industries, including NGO projects. Adept at collaborating with stakeholders, automating processes, and providing technical training to drive operational efficiency.
          </p>
        </div>
      </div>

      {/* Section Title */}
      <div className="mt-4">
        <div className="border border-black">
          <div className="bg-gray-300 p-2 flex justify-between items-center border-b border-black font-bold">
            <p>PROFESSIONAL EXPERIENCE</p><p>62 months</p>
          </div>
          <div className="bg-gray-300 py-1 px-2 flex justify-between items-center font-bold">
            <p>Swiggy, Sr. Manager (HRBP)</p><p>Aug '22, Present</p>
          </div>
        </div>

        <div className="flex justify-center border border-black border-t-0 items-stretch">
          <div className="w-1/5 p-2 flex justify-center flex-col gap-2">
            <p>Sr. Manager (HRBP)</p>
            <p>Projects & Responsibilities</p>
          </div>

          <ul className="list-disc p-2 pl-6 w-4/5 border-l border-black m-0">
            <li className="mb-1">
              Performance management for 270+ employees across Central Functions
              and DineOut BU...
            </li>
            <li className="mb-1">
              Achieved 100%+ staffing for DineOut within 3 months...
            </li>
            <li className="mb-1">Conducted Organizational Diagnosis...</li>
            <li>Developed a learning calendar...</li>
          </ul>
        </div>

        <div className="flex justify-center border border-black border-t-0 items-stretch">
          <div className="w-1/5 p-2 flex justify-center flex-col gap-2">
            <p>Manager, Future of Work</p>
            <p>Projects & Responsibilities</p>
          </div>

          <ul className="list-disc p-2 pl-6 w-4/5 border-l border-black m-0">
            <li className="mb-1">
              priorities and driving organization-wide adoption.
            </li>
            <li className="mb-1">
              New-joiners immersion:Worked with HR shared service team and HRBPs to improve new-joiners experience.
              Improved new joiners ex metrics: Day7 from 4.11 to 4.37, and Day 45: 4.45 to 4.60
            </li>
            <li className="mb-1">Conducted Organizational Diagnosis...</li>
            <li>Developed a learning calendar...</li>
          </ul>
        </div>
      </div>

      <div className="mt-4">
        <div className="bg-gray-300 p-2 flex justify-between items-center border border-black font-bold">
          <p>PROFESSIONAL EXPERIENCE</p><p>62 months</p>
        </div>

        <div className="flex justify-center border border-black border-t-0 items-stretch">
          <div className="w-1/5 p-2 flex justify-center flex-col gap-2">
            <p>Sr. Manager (HRBP)</p>
            <p>Projects & Responsibilities</p>
          </div>

          <ul className="list-disc p-2 pl-6 w-4/5 border-l border-black m-0">
            <li className="mb-1">
              Performance management for 270+ employees across Central Functions
              and DineOut BU...
            </li>
            <li className="mb-1">
              Achieved 100%+ staffing for DineOut within 3 months...
            </li>
            <li className="mb-1">Conducted Organizational Diagnosis...</li>
            <li>Developed a learning calendar...</li>
          </ul>
        </div>
      </div>

      {/* ACADEMIC PROFILE */}
      <div className="mt-4">
        <div className="bg-gray-300 p-2 flex justify-between items-center border border-black font-bold">
          <p>ACADEMIC PROFILE</p>
        </div>

        <div className="border border-black border-t-0">
          {/* M.A. HRM&LR (M.B.A.) */}
          <div className="flex items-stretch">
            <div className="w-3/5 p-2 border-r border-black">
              <p>M.A. HRM&LR (M.B.A.) | Tata Institute of Social Sciences (TISS), Mumbai</p>
            </div>
            <div className="w-1/5 p-2 border-r border-black flex justify-center">
              <p>6.8/10 (CGPA)</p>
            </div>
            <div className="w-1/5 p-2 flex justify-center">
              <p>2020</p>
            </div>
          </div>

          {/* B.Tech. (Mechanical) */}
          <div className="flex items-stretch border-t border-black">
            <div className="w-3/5 p-2 border-r border-black">
              <p>B.Tech. (Mechanical) | G.B. Pant University, Pantnagar</p>
            </div>
            <div className="w-1/5 p-2 border-r border-black flex justify-center">
              <p>7.0/10 (CGPA)</p>
            </div>
            <div className="w-1/5 p-2 flex justify-center">
              <p>2013</p>
            </div>
          </div>

          {/* Class XII */}
          <div className="flex items-stretch border-t border-black">
            <div className="w-3/5 p-2 border-r border-black">
              <p>Class XII (CBSE) | Kendriya Vidyalaya No. 1, Bengal Engineering Group, Roorkee</p>
            </div>
            <div className="w-1/5 p-2 border-r border-black flex justify-center">
              <p>93.2%</p>
            </div>
            <div className="w-1/5 p-2 flex justify-center">
              <p>2009</p>
            </div>
          </div>

          {/* Class X */}
          <div className="flex items-stretch border-t border-black">
            <div className="w-3/5 p-2 border-r border-black">
              <p>Class X (UK State Board) | Kanahiya Lal Dayanand Anglo Vedic Inter College, Roorkee</p>
            </div>
            <div className="w-1/5 p-2 border-r border-black flex justify-center">
              <p>81.0%</p>
            </div>
            <div className="w-1/5 p-2 flex justify-center">
              <p>2007</p>
            </div>
          </div>

          {/* Scholarship */}
          <div className="flex items-stretch border-t border-black">
            <div className="w-full p-2">
              <p>Recipient, 'CBSE Merit Scholarship' for academic excellence, CBSE, Delhi</p>
            </div>
            <div className="w-1/5 p-2 flex justify-center">
              <p>2009</p>
            </div>
          </div>
        </div>
      </div>

      {/* CERTIFICATES */}
      <div className="mt-4">
        <div className="bg-gray-300 p-2 flex justify-between items-center border border-black font-bold">
          <p>CERTIFICATES</p>
        </div>

        <div className="border border-black border-t-0">
          {/* Korn Ferry Leadership Architect */}
          <div className="flex items-stretch">
            <div className="w-4/5 p-2 border-r border-black">
              <p>Korn Ferry Leadership Architect (KFLA) Certification</p>
            </div>
            <div className="w-1/5 p-2 flex justify-center">
              <p>2021</p>
            </div>
          </div>

          {/* Organization Design */}
          <div className="flex items-stretch border-t border-black">
            <div className="w-4/5 p-2 border-r border-black">
              <p>Recipient, 'Certification of Completion', Online course- Organization Design, LinkedIn Learning</p>
            </div>
            <div className="w-1/5 p-2 flex justify-center">
              <p>2020</p>
            </div>
          </div>

          {/* Gamification */}
          <div className="flex items-stretch border-t border-black">
            <div className="w-4/5 p-2 border-r border-black">
              <p>Recipient, 'Certification of Completion', Online course- Gamification, University of Pennsylvania</p>
            </div>
            <div className="w-1/5 p-2 flex justify-center">
              <p>2020</p>
            </div>
          </div>

          {/* People Analytics */}
          <div className="flex items-stretch border-t border-black">
            <div className="w-4/5 p-2 border-r border-black">
              <p>Recipient, 'Certification of Completion', Online course- People Analytics, University of Pennsylvania</p>
            </div>
            <div className="w-1/5 p-2 flex justify-center">
              <p>2018</p>
            </div>
          </div>
        </div>
      </div>

      {/* internship*/}
      <div className="mt-4">
        <div className="bg-gray-300 p-2 flex justify-between items-center border border-black font-bold">
          <p>INTERNSHIP</p>
        </div>

        <div className="border border-black border-t-0">
          <div className="flex items-stretch">
            <div className="w-1/5 p-2 border-r border-black">
              <p>VVF India Ltd.</p>
            </div>
            <div className="w-4/5 p-2">
              <ul className="list-disc pl-6 m-0">
                <li>Built decision-making dashboard for H.R. department on POWER BI</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Positions of Responsibility */}
      <div className="mt-4">
        <div className="bg-gray-300 p-2 flex justify-between items-center border border-black font-bold">
          <p>POSITIONS OF RESPONSIBILITY</p>
        </div>

        {/* TISS, Mumbai */}
        <div className="flex justify-center border border-black border-t-0 items-stretch">
          <div className="w-1/5 p-2 flex justify-center flex-col gap-2 border-r border-black">
            <p>TISS, Mumbai</p>
          </div>
          <ul className="list-disc p-2 pl-6 w-3/5 border-r border-black m-0">
            <li className="mb-1">
              Core-member, Institute's Innovation Council (I.I.C.), TISS
            </li>
            <li className="mb-1">
              Member, Junior Alumni Committee, TISS
            </li>
          </ul>
          <div className="w-1/5 p-2 flex justify-center items-center  flex-col gap-2">
            <p>2019-20</p>
            <p>2018-19</p>
          </div>
        </div>

        {/* G B Pant University */}
        <div className="flex justify-center border border-black border-t-0 items-stretch">
          <div className="w-1/5 p-2 flex justify-center flex-col gap-2 border-r border-black">
            <p>G B Pant University</p>
          </div>
          <ul className="list-disc p-2 pl-6 w-3/5 border-r border-black m-0">
            <li className="mb-1">
              Member, Science and Literary Bureau (S.L.B.)
            </li>
            <li className="mb-1">
              Member, Society of Automotive Engineers (S.A.E.)
            </li>
          </ul>
          <div className="w-1/5 p-2 flex justify-center items-center  flex-col gap-2">
            <p>2010-13</p>
            <p>2010-13</p>
          </div>
        </div>
      </div>


      {/* Extra Curricular Activities */}
      <div className="mt-4">
        <div className="bg-gray-300 p-2 flex justify-between items-center border border-black font-bold">
          <p>EXTRA CURRICULAR ACTIVITIES</p>
        </div>

        {/* Social Work */}
        <div className="flex justify-center border border-black border-t-0 items-stretch">
          <div className="w-1/5 p-2 flex justify-center flex-col gap-2 border-r border-black">
            <p>Social Work</p>
          </div>
          <ul className="list-disc p-2 pl-6 w-3/5 border-r border-black m-0">
            <li className="mb-1">
              Recipient, 'B' Certificate, National Service Scheme, Pantnagar
            </li>
            <li className="mb-1">
              Founder, Astitva (NGO), Pantnagar
            </li>
          </ul>
          <div className="w-1/5 p-2 flex justify-center items-center flex-col gap-2">
            <p>2012</p>
            <p>2012</p>
          </div>
        </div>

        {/* Technical & Managerial */}
        <div className="flex justify-center border border-black border-t-0 items-stretch">
          <div className="w-1/5 p-2 flex justify-center flex-col gap-2 border-r border-black">
            <p>Technical & Managerial</p>
          </div>
          <ul className="list-disc p-2 pl-6 w-3/5 border-r border-black m-0">
            <li className="mb-1">
              Co-ordinator, Impactathon, problem-solving contest
            </li>
            <li className="mb-1">
              Co-ordinator, 'Colosseum', Annual College Festival
            </li>
          </ul>
          <div className="w-1/5 p-2 flex justify-center items-center  flex-col gap-2">
            <p>2019</p>
            <p>2013</p>
          </div>
        </div>

        {/* Social Media */}
        <div className="flex justify-center border border-black border-t-0 items-stretch">
          <div className="w-1/5 p-2 flex justify-center flex-col gap-2 border-r border-black">
            <p>Social Media</p>
          </div>
          <ul className="list-disc p-2 pl-6 w-3/5 border-r border-black m-0">
            <li>Started MYTISS TV, TISS, Mumbai</li>
          </ul>
          <div className="w-1/5 p-2 flex justify-center items-center flex-col gap-2">
            <p>2019</p>
          </div>
        </div>
      </div>


      {/* Interests and Hobbies */}
      <div className="mt-4">
        <div className="bg-gray-300 p-2 flex justify-between items-center border border-black font-bold">
          <p>INTERESTS AND HOBBIES</p>
        </div>

        <div className="border border-black border-t-0 p-2">
          <ul className="list-disc pl-6 m-0">
            <li className="mb-1">Reading non-fiction books (Business, psychology, sociology)</li>
            <li>Video shooting and editing</li>
          </ul>
        </div>
      </div>

      {/* Skills Section*/}
      <div className="mt-4">
        <div className="bg-gray-300 p-2 flex justify-between items-center border border-black font-bold">
          <p>SKILLS</p>
        </div>

        <div className="border border-black border-t-0 p-2">
          <ul className="list-disc pl-6 m-0">
            <li className="mb-1">Problem Solving skills</li>
            <li className="mb-1">Stakeholder Management & Networking Skills</li>
            <li>Digital Analysis (Advanced Excel and PowerBI)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}