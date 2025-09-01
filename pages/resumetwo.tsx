import React from 'react';

const ResumeTemplate = () => {
  return (
    <div style={{
      maxWidth: '56rem',
      margin: '0 auto',
      padding: '1.5rem',
      backgroundColor: 'white',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      borderRadius: '0.5rem'
    }}>
      {/* Header Section */}
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{
          fontSize: '1.875rem',
          fontWeight: '700',
          color: '#1f2937'
        }}>ARJUN SHARMA</h1>
        <p style={{
          fontSize: '1.125rem',
          color: '#4b5563',
          marginBottom: '0.5rem'
        }}>Full Stack Developer</p>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.875rem',
          color: '#374151'
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span>📞7505700448</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span>📧arjunsharma.he99@gmail.com</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span>🔗https://portfolio-arjunsharma999s-projects.wercd.app/</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span>🌐Roorkee, UK</span>
          </div>
        </div>
      </header>

      <div style={{ display: 'flex', width: '100%' }}>
        <div style={{ width: '60%', paddingRight: '2rem' }}>
          {/* Experience Section */}
          <section style={{ marginBottom: '2rem' }}>
            <h2 style={{
              fontSize: '1.25rem',
              fontWeight: '700',
              color: '#1f2937'
            }}>EXPERIENCE</h2>
            <div style={{
              borderBottom: '2px solid #d1d5db',
              marginBottom: '1.5rem'
            }}></div>
            {/* Job 1 */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '0.5rem'
              }}>
                <h3 style={{
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  color: '#1f2937'
                }}>Software Engineer</h3>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.875rem',
                color: '#374151',
                marginBottom: '0.75rem'
              }}>
                <div style={{
                  display: 'flex',
                  fontSize: '1rem',
                  fontWeight: '700',
                  color: '#1f2937'
                }}>
                  <span style={{ marginRight: '0.5rem' }}>🏢</span>
                  <span>KB Sensor Mart</span>
                </div>
                <div style={{
                  fontSize: '0.875rem',
                  color: '#4b5563'
                }}>📆06/2024 - Present <span style={{ paddingLeft: '0.5rem' }}>🏠︎ Roorkee, UK</span></div>
              </div>
              <ul style={{
                listStyleType: 'disc',
                paddingLeft: '1.25rem',
                marginTop: '0.5rem',
                fontSize: '0.875rem',
                color: '#374151'
              }}>
                <li style={{ marginBottom: '0.5rem' }}>Engineered & developed Solar Powered Weather Station using Python, FastAPI, React, Reaks, and Tailwind CSS, improving data visualization efficiency by 40% and reducing system response time by 25%.</li>
                <li style={{ marginBottom: '0.5rem' }}>Developed a Seismic Hazard Data Logger web application capable of detecting high-frequency waves in DNS with accuracy using Python, FastAPI, React, and ContextAPI.</li>
                <li style={{ marginBottom: '0.5rem' }}>Implemented IoT data processing pipelines using AWS EC2, MQTT, and SMTP, optimizing sensor data transmission by 35% and reducing latency by 20%.</li>
                <li>Pioneered IoT Tunneling techniques for remote device management, enabling secure access to field-equipped Raspberry Pi devices and reducing maintenance visits by 60%.</li>
              </ul>
            </div>

            {/* Job 2 */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '0.5rem'
              }}>
                <h3 style={{
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  color: '#1f2937'
                }}>Internship</h3>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.875rem',
                color: '#374151',
                marginBottom: '0.75rem'
              }}>
                <div style={{
                  display: 'flex',
                  fontSize: '1rem',
                  fontWeight: '700',
                  color: '#1f2937'
                }}>
                  <span style={{ marginRight: '0.5rem' }}>🏢</span>
                  <span>Spyder Tech Services</span>
                </div>
                <div style={{
                  fontSize: '0.875rem',
                  color: '#4b5563'
                }}>📆06/2023 - 08/2023 <span style={{ paddingLeft: '0.5rem' }}>🏠︎ Dehradun</span></div>
              </div>
              <ul style={{
                listStyleType: 'disc',
                paddingLeft: '1.25rem',
                marginTop: '0.5rem',
                fontSize: '0.875rem',
                color: '#374151'
              }}>
                <li style={{ marginBottom: '0.5rem' }}>Collaborated with cross-functional teams to implement responsive UI requirements using React and Bootstrap, increasing user engagement metrics by 30%.</li>
                <li style={{ marginBottom: '0.5rem' }}>Developed reusable frontend components that reduced development time by 40% for subsequent projects.</li>
                <li>Implemented Git-based version control workflow that enhanced team collaboration efficiency by 25% and reduced merge conflicts by 50%.</li>
              </ul>
            </div>

            {/* Job 3 */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '0.5rem'
              }}>
                <h3 style={{
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  color: '#1f2937'
                }}>Project Intern</h3>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.875rem',
                color: '#374151',
                marginBottom: '0.75rem'
              }}>
                <div style={{
                  display: 'flex',
                  fontSize: '1rem',
                  fontWeight: '700',
                  color: '#1f2937'
                }}>
                  <span style={{ marginRight: '0.5rem' }}>🏢</span>
                  <span>IIT Roorkee</span>
                </div>
                <div style={{
                  fontSize: '0.875rem',
                  color: '#4b5563'
                }}>📆08/2022 - 10/2022 <span style={{ paddingLeft: '0.5rem' }}>🏠︎ Roorkee</span></div>
              </div>
              <ul style={{
                listStyleType: 'disc',
                paddingLeft: '1.25rem',
                marginTop: '0.5rem',
                fontSize: '0.875rem',
                color: '#374151'
              }}>
                <li style={{ marginBottom: '0.5rem' }}>Designed and developed a full-stack website for the Soft Computing Laboratory using HTML, CSS, JavaScript, PHP, and Bootstrap, serving over 200+ users.</li>
                <li style={{ marginBottom: '0.5rem' }}>Implemented a responsive and user-friendly interface, improving navigation efficiency by 30% and enhancing overall accessibility.</li>
                <li>Developed interactive features to showcase the IBS1-Dr research projects and publications, increasing user engagement by 25%.</li>
              </ul>
            </div>
          </section>

          {/* Education Section */}
          <section style={{ marginBottom: '2rem' }}>
            <h2 style={{
              fontSize: '1.25rem',
              fontWeight: '700',
              color: '#1f2937'
            }}>EDUCATION</h2>
            <div style={{
              borderBottom: '2px solid #d1d5db',
              marginBottom: '1.5rem'
            }}></div>

            <div style={{ marginBottom: '1rem' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '0.25rem'
              }}>
                <h3 style={{
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  color: '#1f2937'
                }}>Bachelors Of Technology</h3>
              </div>
              <div style={{ display: 'flex' }}>
                <div style={{
                  fontSize: '1rem',
                  fontWeight: '700',
                  width: '60%',
                  color: '#374151'
                }}>
                  <p>Uttarakhand Technical University</p>
                  <div style={{
                    fontWeight: '400',
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: '0.5rem'
                  }}>
                    <p style={{
                      fontSize: '0.875rem',
                      color: '#4b5563'
                    }}>📆 07/2021 - 09/2024</p>
                    <p style={{
                      fontSize: '0.875rem',
                      color: '#4b5563'
                    }}>🏠︎ Roorkee, UK</p>
                  </div>
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  alignItems: 'center',
                  width: '40%'
                }}>
                  <p style={{
                    fontSize: '0.875rem',
                    color: '#4b5563',
                    borderLeft: '2px solid #d1d5db',
                    paddingLeft: '0.75rem'
                  }}><span>gap</span> <br /> 4.0 / 4.0</p>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex' }}>
              <div style={{ marginBottom: '1rem', width: '60%' }}>
                <h3 style={{
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  color: '#1f2937',
                  marginBottom: '0.25rem'
                }}>Class XII</h3>
                <div style={{
                  fontSize: '0.875rem',
                  color: '#374151'
                }}>Doon Public School</div>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'flex-end',
                alignItems: 'center',
                width: '40%'
              }}>
                <p style={{
                  fontSize: '0.875rem',
                  color: '#4b5563',
                  borderLeft: '2px solid #d1d5db',
                  paddingLeft: '0.75rem'
                }}><span>gap</span> <br /> 3.0 / 4.0</p>
              </div>
            </div>

            <div style={{ display: 'flex' }}>
              <div style={{ marginBottom: '1rem', width: '60%' }}>
                <h3 style={{
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  color: '#1f2937',
                  marginBottom: '0.25rem'
                }}>Class X</h3>
                <div style={{
                  fontSize: '0.875rem',
                  color: '#374151'
                }}>Doon Public School</div>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'flex-end',
                alignItems: 'center',
                width: '40%'
              }}>
                <p style={{
                  fontSize: '0.875rem',
                  color: '#4b5563',
                  borderLeft: '2px solid #d1d5db',
                  paddingLeft: '0.75rem'
                }}><span>gap</span> <br /> 3.0 / 4.0</p>
              </div>
            </div>
          </section>
        </div>


        <div style={{ width: '40%', paddingLeft: '0.5rem' }}>
          {/* Projects Section */}
          <section style={{ marginBottom: '2rem' }}>
            <h2 style={{
              fontSize: '1.125rem',
              fontWeight: '700',
              color: '#1f2937'
            }}>PROJECTS</h2>
            <div style={{
              borderBottom: '2px solid #d1d5db',
              marginBottom: '1.5rem'
            }}></div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{
                fontSize: '1.125rem',
                fontWeight: '600',
                color: '#1f2937',
                marginBottom: '0.5rem'
              }}>IoT-Based Data Monitoring System</h3>
              <ul style={{
                listStyleType: 'disc',
                paddingLeft: '1.25rem',
                marginTop: '0.5rem',
                fontSize: '0.875rem',
                color: '#374151'
              }}>
                <li style={{ marginBottom: '0.5rem' }}>Developed a comprehensive monitoring solution using Raspberry Pi with multiple environmental sensors and a Python and React Dashboard.</li>
                <li style={{ marginBottom: '0.5rem' }}>Implemented data visualization component that processed and displayed real-time metrics with less than 1s latency using various protocols such as MQTT.</li>
                <li>Deployed using AWS Lambda function for serverless deployment for quick access and decompression of data using Dynamo DB.</li>
              </ul>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{
                fontSize: '1.125rem',
                fontWeight: '600',
                color: '#1f2937',
                marginBottom: '0.5rem'
              }}>IoT Based Seismic Waves Data Logger</h3>
              <ul style={{
                listStyleType: 'disc',
                paddingLeft: '1.25rem',
                marginTop: '0.5rem',
                fontSize: '0.875rem',
                color: '#374151'
              }}>
                <li style={{ marginBottom: '0.5rem' }}>Developed an advanced system that captures and analyzes seismic waves creating real-time graphical representation using Python and React.</li>
                <li style={{ marginBottom: '0.5rem' }}>Deployed an intuitive dashboard with interactive visualizations that allow researchers to examine wave patterns with precise filtering capabilities.</li>
                <li>Implemented an open-source tool for seamless data archiving and retrieval ensuring data integrity for long-term use.</li>
              </ul>
            </div>
          </section>

          <div style={{
            borderBottom: '2px solid #d1d5db',
            marginBottom: '1.5rem'
          }}></div>

          {/* Skills Section */}
          <section style={{ marginBottom: '2rem' }}>
            <h2 style={{
              fontSize: '1.25rem',
              fontWeight: '700',
              color: '#1f2937',
              marginBottom: '1rem'
            }}>SKILLS</h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: '1rem'
            }}>
              {[
                'AWS', 'Bootstrap', 'CSS', 'EC2', 'Git', 'Github', 'HTML', 'IAM',
                'IoT', 'JavaScript', 'Next.js', 'PHP', 'Python', 'React', 'Redux',
                'SMTP', 'Spyder', 'SQL', 'Tailwind', 'Vercel', 'Node.js', 'Raspberry Pi'
              ].map((skill) => (
                <div key={skill} style={{
                  borderBottom: '1px solid',
                  fontSize: '0.875rem',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  whiteSpace: 'nowrap',
                  padding: '0.25rem 0',
                  color: '#1f2937',
                  textAlign: 'start'
                }}>
                  {skill}
                </div>
              ))}
            </div>
          </section>

          <div style={{
            borderBottom: '2px solid #d1d5db',
            marginBottom: '1.5rem'
          }}></div>

          {/* Certifications & Achievements */}
          <section style={{ marginBottom: '2rem' }}>
            <h2 style={{
              fontSize: '1.25rem',
              fontWeight: '700',
              color: '#1f2937',
              marginBottom: '1rem'
            }}>CERTIFICATION</h2>
            <div style={{ marginBottom: '1rem' }}>
              <h3 style={{
                fontSize: '1.125rem',
                fontWeight: '600',
                color: '#1f2937'
              }}>AWS Cloud Practitioner Certification</h3>
              <p style={{
                fontSize: '0.875rem',
                color: '#374151'
              }}>Amazon Web Services</p>
            </div>

            <h2 style={{
              fontSize: '1.25rem',
              fontWeight: '700',
              color: '#1f2937',
              marginBottom: '1rem',
              marginTop: '1.5rem'
            }}>ACHIEVEMENTS</h2>
            <ul style={{
              listStyleType: 'disc',
              paddingLeft: '1.25rem',
              marginTop: '0.5rem',
              fontSize: '0.875rem',
              color: '#374151'
            }}>
              <li style={{ marginBottom: '0.5rem' }}>Achieved 3 rewards for outstanding contribution in current work</li>
              <li style={{ marginBottom: '0.5rem' }}>Participated in State level Hackathon</li>
              <li>Holds an NCC "C" certificate Grade (Alpha)</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ResumeTemplate;