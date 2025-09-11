import './Achievements.css';

const Achievements = () => {
  const communityVolunteering = [
    {
      id: 1,
      title: "WiBees Committee Member - FY26",
      organization: "Wiley",
      date: "May 2025 - Present · 5 mos",
      description: "Volunteering as a member of WiBees, a team at Wiley that organizes events and activities.",
      icon: "Team"
    },
    {
      id: 2,
      title: "Secretary, IEEE Computer Society of SLIIT",
      organization: "IEEE Computer Society",
      date: "August 2023 - Feb 2025 · 1 yr 7 mos",
      description: "Contributed to program development and execution for Unravel 2.0 technology event.",
      icon: "Leadership"
    },
    {
      id: 3,
      title: "Active IEEE Volunteer",
      organization: "IEEE at SLIIT",
      date: "August 2023 - February 2025",
      description: "Contributing to program development and execution for Unravel 2.0 technology event.",
      icon: "Volunteer"
    },
    {
      id: 4,
      title: "Event Chairperson - SLIITXtreme 3.0",
      organization: "IEEE SLIIT",
      date: "August 2024 - October 2024",
      description: "Contributed to program development and execution for Unravel 2.0 technology event.",
      icon: "Event"
    },
    {
      id: 5,
      title: "Editorial Lead - CyberShield 3.0",
      organization: "IEEE SLIIT",
      date: "October 2023 - March 2024",
      description: "Contributed to program development and execution for Unravel 2.0 technology event.",
      icon: "Editorial"
    },
    {
      id: 6,
      title: "Program Team Member - Unravel 2.0",
      organization: "IEEE SLIIT",
      date: "October 2023 - December 2023",
      description: "Contributed to program development and execution for Unravel 2.0 technology event.",
      icon: "Program"
    },
    {
      id: 7,
      title: "Wikipedia Editor",
      organization: "Wikipedia Foundation",
      date: "December 2020 - January 2023",
      description: "Contributed as volunteer editor for Wikipedia, the Free Encyclopedia, improving content accuracy and accessibility.",
      icon: "Content"
    }
  ];

  const competitions = [
    {
      id: 1,
      title: "Codesprint 8 Participant",
      organization: "IEEE Student Branch of IIT",
      date: "February 2024 - June 2024",
      description: "Participated in the largest inter-university start-up battle, showcasing innovative technology solutions.",
      icon: "Competition"
    },
    {
      id: 2,
      title: "HackX 9.0 Participant",
      organization: "University of Kelaniya - IMSSA",
      date: "July 2024 - August 2024",
      description: "Competed in inter-university start-up challenge organized by Industrial Management Science Students' Association.",
      icon: "Innovation"
    }
  ];

  const schoolActivities = [
    {
      id: 1,
      title: "Science Society Member",
      organization: "Zahira College",
      date: "2019-2022",
      description: "Active participant in science-related activities and competitions.",
      icon: "Science"
    },
    {
      id: 2,
      title: "Computer Society Member",
      organization: "Zahira College",
      date: "2019-2022",
      description: "Engaged in computer science and technology-related activities.",
      icon: "Computer"
    },
    {
      id: 3,
      title: "College Choir Team Member",
      organization: "Zahira College",
      date: "2014-2017",
      description: "Performed in school events.",
      icon: "Music"
    },
    {
      id: 4,
      title: "Islamic Society Member",
      organization: "Zahira College",
      date: "2014-2018",
      description: "Participated in religious and cultural activities.",
      icon: "Culture"
    },
    {
      id: 5,
      title: "Environment Society Member",
      organization: "Zahira College",
      date: "2014-2016",
      description: "Contributed to environmental conservation activities and awareness programs.",
      icon: "Environment"
    }
  ];

  return (
    <div className="achievements">
      <div className="achievements-container">
        <h1 className="section-title">Achievements & Activities</h1>
        <p className="section-subtitle">
          Leadership roles, competitions, and community contributions that shaped my journey
        </p>
        
        <div className="achievements-section">
          <h2>Community Volunteering</h2>
          <div className="achievements-grid">
            {communityVolunteering.map(role => (
              <div key={role.id} className="achievement-card glass">
                <div className="achievement-icon">
                  <span>{role.icon}</span>
                </div>
                <div className="achievement-content">
                  <h3>{role.title}</h3>
                  <h4>{role.organization}</h4>
                  <span className="achievement-date">{role.date}</span>
                  <p>{role.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="achievements-section">
          <h2>Competition Participation</h2>
          <div className="achievements-grid">
            {competitions.map((achievement) => (
              <div key={achievement.id} className="achievement-card glass">
                <div className="achievement-icon">
                  <span>{achievement.icon}</span>
                </div>
                <div className="achievement-content">
                  <h3>{achievement.title}</h3>
                  <h4>{achievement.organization}</h4>
                  <span className="achievement-date">{achievement.date}</span>
                  <p>{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="achievements-section">
          <h2>School Activities</h2>
          <div className="achievements-grid school-activities">
            {schoolActivities.map((achievement) => (
              <div key={achievement.id} className="achievement-card glass small">
                <div className="achievement-icon">
                  <span>{achievement.icon}</span>
                </div>
                <div className="achievement-content">
                  <h3>{achievement.title}</h3>
                  <h4>{achievement.organization}</h4>
                  <span className="achievement-date">{achievement.date}</span>
                  <p>{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Achievements;