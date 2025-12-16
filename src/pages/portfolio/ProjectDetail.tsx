import React, { useState } from "react";
import styled, { createGlobalStyle } from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  ArrowRight, Linkedin, Facebook, Share2, Smartphone, 
  Layers, Users, MessageSquare, Shield, Zap, GitMerge 
} from "react-feather";

// --- GLOBAL STYLES ---
const GlobalStyle = createGlobalStyle`
  body {
    background-color: #ffffff;
    color: #111;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    overflow-x: hidden;
  }
`;

// --- CONSTANTS & DATA ---
const COLORS = {
  blue: "#1a2bf2", // The deep Coax/CodeNest blue
  text: "#111111",
  textGrey: "#6b7280",
  lightBg: "#f8f9fa", 
  featureBg: "#cbb05b", // Gold/Olive from screenshot
  border: "#e5e7eb",
};

const PROJECT_DATA = {
  title: "Car meetups and group rides navigation app",
  category: "Automotive",
  website: "www.roadnrally.com",
  summary: "Road&Rally was founded by a car enthusiast and designer who wanted to bring his vision of connected driving experiences to life. As both the client and creative force, he envisioned an app that would blend sleek functionality with the thrill of group rides.",
  challenge: "While typical automotive app development services excel at individual route planning, they struggle with coordinated movement — an important requirement for car enthusiasts who want to ride together. The technical constraints included maintaining precise location synchronization across multiple devices, ensuring reliable performance in areas with poor connectivity, and delivering smooth operation even during high-speed driving scenarios.",
  solution: "We engineered a custom real-time socket connection engine that synchronizes GPS data between all group members with sub-second latency. The interface was stripped of all non-essential elements to focus purely on the drive, using high-contrast maps and large interaction zones. We also implemented an offline-first architecture that caches route segments, ensuring the group stays connected even when cellular data drops in remote canyons.",
  services: ["Mobile App Development", "MVP Development", "Quality Assurance", "Third-party integration"],
  timeline: "July 2024 — Ongoing",
};

// --- IMAGES FIXED: POINTING TO /images/ ---
const FEATURES = [
  {
    id: 0,
    title: "Synchronized group navigation",
    desc: "The foundation of this ride app is its real-time route synchronization engine. Using Mapbox technology ensures all participants in a driving group receive identical turn-by-turn directions — solving the core frustration where traditional navigation apps suggest different routes to each driver.",
    img: "/images/feature-nav.jpg"
  },
  {
    id: 1,
    title: "Event creation & ticketing",
    desc: "Organizers can create public or private events, set entry fees, and manage attendee lists directly within the app. Integrated payment processing makes monetization seamless for rally organizers.",
    img: "/images/feature-events.jpg"
  },
  {
    id: 2,
    title: "High-speed offline mode",
    desc: "Built for the backroads where signals fade. The app intelligently downloads route data ahead of time and syncs position data peer-to-peer when the cloud is unreachable.",
    img: "/images/feature-nav.jpg" 
  }
];

// --- PARTNER DATA (CodeNest) ---
const PARTNER_REASONS = [
  { 
    title: "Flexibility & adaptability", 
    desc: "Our team understands the importance of flexibility in the industry, which is why we work around your schedule to provide services at a time that's convenient for you.",
    icon: <Layers size={28} /> 
  },
  { 
    title: "Skilled and dedicated team", 
    desc: "The CodeNest team consists of pioneering industry experts and experienced professionals who meet high proficiency standards. We stick to our ethos and are dedicated.",
    icon: <Users size={28} /> 
  },
  { 
    title: "Ongoing support", 
    desc: "We're committed to providing excellent support throughout the entire project lifecycle. We pay close attention to the professional skills of our managers to ensure seamless cooperation.",
    icon: <MessageSquare size={28} /> 
  },
  { 
    title: "Security and confidentiality", 
    desc: "At CodeNest, we take data privacy and security very seriously. We sign a non-disclosure agreement (NDA) and guarantee to keep all project information safe and establish trust.",
    icon: <Shield size={28} /> 
  },
  { 
    title: "Growth-focused approach", 
    desc: "Businesses need to constantly adapt and grow. We implement cutting-edge tools that help your business and technology scale for long-term success.",
    icon: <Zap size={28} /> 
  },
  { 
    title: "Agile methodology", 
    desc: "At CodeNest, we value transparency and efficiency. That's why we follow a truly agile approach. We aim to remain flexible and responsive to your needs at all times.",
    icon: <GitMerge size={28} /> 
  },
];

// --- MAIN COMPONENT ---

export default function RoadRallyPage() {
  const [activeTab, setActiveTab] = useState<"challenge" | "solution">("challenge"); 
  const [featureIndex, setFeatureIndex] = useState(0);

  return (
    <>
      <GlobalStyle />
      <PageContainer>
        
        {/* --- MAIN GRID LAYOUT --- */}
        <MainGrid>
          
          {/* --- LEFT SIDEBAR (STICKY) --- */}
          <Sidebar>
            <CategoryBadge>
              <Smartphone size={14} /> {PROJECT_DATA.category}
            </CategoryBadge>

            <MetaSection>
              <MetaTitle>Services:</MetaTitle>
              <MetaTags>
                {PROJECT_DATA.services.map((s, i) => <Tag key={i}>{s}</Tag>)}
              </MetaTags>
            </MetaSection>

            <MetaList>
              <MetaItem>
                <div className="label">The team <span className="count">4</span></div>
              </MetaItem>
              <MetaItem>
                <div className="label">Technologies</div>
              </MetaItem>
              <MetaItem>
                <div className="label">Integrations</div>
              </MetaItem>
            </MetaList>

            <TimelineBox>
              <small>Timeline: {PROJECT_DATA.timeline}</small>
              <a href={`https://${PROJECT_DATA.website}`} target="_blank" rel="noreferrer">
                Website: {PROJECT_DATA.website}
              </a>
            </TimelineBox>

            <Socials>
              <div className="icon"><Linkedin size={18} /></div>
              <div className="icon"><Facebook size={18} /></div>
              <div className="icon"><Share2 size={18} /></div>
            </Socials>
          </Sidebar>

          {/* --- RIGHT CONTENT (SCROLLABLE) --- */}
          <ContentColumn>
            
            {/* 1. Header Area */}
            <HeaderArea>
              <ProjectLogo>
                <span>🛠️</span> / Road&Rally
              </ProjectLogo>
              <MainTitle>{PROJECT_DATA.title}</MainTitle>
            </HeaderArea>

            {/* 2. Hero Image */}
            <HeroImageWrapper>
              <img src="/images/hero-phones.png" alt="App Showcase" />
            </HeroImageWrapper>

            {/* 3. Introduction & Toggle */}
            <IntroSection>
              <SummaryText>{PROJECT_DATA.summary}</SummaryText>
              
              <ToggleHeader>
                <ToggleTitle 
                  $active={activeTab === "challenge"} 
                  onClick={() => setActiveTab("challenge")}
                >
                  Challenge
                </ToggleTitle>
                
                <Switch onClick={() => setActiveTab(activeTab === "challenge" ? "solution" : "challenge")}>
                  <motion.div 
                    className="ball"
                    animate={{ x: activeTab === "solution" ? 32 : 4 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </Switch>

                <ToggleTitle 
                  $active={activeTab === "solution"} 
                  onClick={() => setActiveTab("solution")}
                  style={{ color: activeTab === "solution" ? COLORS.text : "#ccc" }}
                >
                  The solution
                </ToggleTitle>
              </ToggleHeader>

              <AnimatePresence mode="wait">
                <ContentText
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {activeTab === "challenge" ? PROJECT_DATA.challenge : PROJECT_DATA.solution}
                </ContentText>
              </AnimatePresence>
            </IntroSection>

            {/* 4. User Roles */}
            <SectionBlock>
              <SectionHeading>User role</SectionHeading>
              <RoleItem>
                <h4>Admin</h4>
                <p>The app includes administrative oversight for managing user accounts, monitoring event activity, and ensuring platform stability.</p>
              </RoleItem>
              <RoleItem>
                <h4>Event Organizer</h4>
                <p>Organizers power this custom navigation app by creating paid events. Their subscription unlocks tools to design multi-stop routes.</p>
              </RoleItem>
              <RoleItem>
                <h4>Driver</h4>
                <p>Drivers experience why this new car ride app gets groups right. They can purchase event access through integrated payments.</p>
              </RoleItem>
            </SectionBlock>

            {/* 5. Key Features (Tabbed) */}
            <FeaturesWrapper>
              <BigTextHeading>Key features</BigTextHeading>
              
              <TabList>
                {FEATURES.map((f, i) => (
                  <TabButton 
                    key={i} 
                    $active={featureIndex === i}
                    onClick={() => setFeatureIndex(i)}
                  >
                    {f.title}
                  </TabButton>
                ))}
              </TabList>

              <FeatureDisplay>
                <FeatureInfo>
                  <h3>{FEATURES[featureIndex].title}</h3>
                  <p>{FEATURES[featureIndex].desc}</p>
                  <NavControls>
                    <button onClick={() => setFeatureIndex(prev => (prev === 0 ? FEATURES.length - 1 : prev - 1))}>←</button>
                    <button onClick={() => setFeatureIndex(prev => (prev + 1) % FEATURES.length)}>→</button>
                  </NavControls>
                </FeatureInfo>
                <FeatureVisual>
                   <div className="phone-container">
                     <img src={FEATURES[featureIndex].img} alt="Feature" />
                   </div>
                   <div className="caption">/ Group Navigation</div>
                </FeatureVisual>
              </FeatureDisplay>
            </FeaturesWrapper>

            {/* 6. Business Outcomes */}
            <SectionBlock>
              <SectionHeading>Business outcomes</SectionHeading>
              <ContentText>
                The successful launch of this iPhone car navigation app delivered what the automotive enthusiast community needed — a specialized tool that turns group drives into perfectly synchronized experiences. The client now operates a fully functional platform where organizers host 2 paid events monthly on average.
                <br /><br />
                The technical foundation already handles the client's immediate needs while being built to scale for larger participant events.
              </ContentText>
            </SectionBlock>

             {/* 7. Full Width Mid Image */}
             <FullWidthImage>
               <img src="/images/mid-banner.jpg" alt="Rally Life" />
             </FullWidthImage>

          </ContentColumn>
        </MainGrid>

        {/* --- BOTTOM SECTION: WHY PARTNER (Fixed Layout) --- */}
        <BottomSection>
          <Container>
            <BigTextHeading style={{ textAlign: 'center', marginBottom: 60, fontSize: '52px' }}>
              Why partner with CodeNest?
            </BigTextHeading>
            
            <WhyGrid>
              {PARTNER_REASONS.map((item, index) => (
                <WhyItem key={index}>
                  <div className="icon-wrapper">{item.icon}</div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </WhyItem>
              ))}
            </WhyGrid>
          </Container>
        </BottomSection>

        {/* --- FOOTER: OTHER PROJECTS --- */}
        <FooterSection>
          <Container>
             <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 40}}>
                <BigTextHeading>Other projects</BigTextHeading>
                <LinkButton to="/portfolio">See All Projects <ArrowRight size={16}/></LinkButton>
             </div>
             
             <ProjectsGrid>
                <ProjectCard>
                  <div className="meta">Logistics and transportation</div>
                  <h3>RoadStr</h3>
                  <div className="tags">Mobile app / Software modernization</div>
                  <img src="/images/project-roadstr.jpg" alt="RoadStr" />
                </ProjectCard>
                <ProjectCard>
                  <div className="meta">Travel</div>
                  <h3>Driven Connect / Wemove</h3>
                  <div className="tags">MVP development / Web development</div>
                  <img src="/images/project-driven.jpg" alt="Driven" />
                </ProjectCard>
             </ProjectsGrid>
          </Container>
        </FooterSection>

      </PageContainer>
    </>
  );
}

// --- STYLED COMPONENTS ---

const PageContainer = styled.div`
  background: #fff;
  min-height: 100vh;
  padding-top: 60px; /* Small padding top since navbar is gone */
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px;
  @media(max-width:768px){ padding: 0 20px; }
`;

// Layout Grid: 300px Sidebar | 1fr Content
const MainGrid = styled(Container)`
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 60px;
  position: relative;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr; 
  }
`;

const Sidebar = styled.aside`
  position: sticky;
  top: 40px; 
  height: fit-content;
  padding-top: 20px;

  @media (max-width: 1024px) {
    position: relative;
    top: 0;
    margin-bottom: 60px;
  }
`;

const CategoryBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #eef2ff;
  color: ${COLORS.blue};
  padding: 8px 16px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 40px;
`;

const MetaSection = styled.div` margin-bottom: 30px; `;
const MetaTitle = styled.h5` font-size: 14px; color: ${COLORS.textGrey}; margin-bottom: 15px; font-weight: 400; text-transform: uppercase; letter-spacing: 0.05em;`;
const MetaTags = styled.div` display: flex; flex-direction: column; gap: 8px; `;
const Tag = styled.span` background: #f3f4f6; padding: 8px 12px; font-size: 15px; color: #333; width: fit-content; `;

const MetaList = styled.div`
  border-top: 1px solid ${COLORS.border};
`;

const MetaItem = styled.div`
  border-bottom: 1px solid ${COLORS.border};
  padding: 16px 0;
  cursor: pointer;
  .label { display: flex; justify-content: space-between; font-weight: 500; font-size: 15px; }
  .count { background: #eef2ff; color: ${COLORS.blue}; padding: 2px 8px; border-radius: 10px; font-size: 12px; }
`;

const TimelineBox = styled.div`
  margin-top: 40px;
  font-size: 14px;
  color: ${COLORS.textGrey};
  display: flex;
  flex-direction: column;
  gap: 8px;
  a { color: ${COLORS.blue}; text-decoration: underline; }
`;

const Socials = styled.div`
  display: flex; gap: 10px; margin-top: 40px;
  .icon { 
    width: 36px; height: 36px; background: ${COLORS.text}; color: white; 
    display: flex; align-items: center; justify-content: center; border-radius: 50%;
    font-size: 14px; cursor: pointer; transition: 0.2s;
    &:hover { background: ${COLORS.blue}; }
  }
`;

const ContentColumn = styled.div`
  padding-bottom: 100px;
`;

const HeaderArea = styled.div`
  margin-bottom: 60px;
`;
const ProjectLogo = styled.div` font-size: 18px; font-weight: 600; margin-bottom: 20px; display: flex; align-items: center; gap: 10px; `;
const MainTitle = styled.h1` font-size: clamp(36px, 5vw, 64px); line-height: 1.05; font-weight: 500; letter-spacing: -0.02em; `;

const HeroImageWrapper = styled.div`
  width: 100%;
  background: #000;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 80px;
  img { width: 100%; display: block; object-fit: cover; }
`;

const IntroSection = styled.div` margin-bottom: 100px; `;
const SummaryText = styled.p` font-size: 20px; line-height: 1.6; color: #333; margin-bottom: 60px; max-width: 90%; `;

const ToggleHeader = styled.div`
  display: flex; align-items: center; gap: 20px; margin-bottom: 30px;
`;

const ToggleTitle = styled.h2<{ $active: boolean }>`
  font-size: 32px; font-weight: 500; cursor: pointer; margin: 0;
  color: ${props => props.$active ? COLORS.text : "#e0e0e0"};
  transition: color 0.3s;
`;

const Switch = styled.div`
  width: 70px; height: 38px; background: ${COLORS.blue}; border-radius: 20px; 
  padding: 4px; cursor: pointer; display: flex; align-items: center;
  .ball { width: 30px; height: 30px; background: white; border-radius: 50%; }
`;

const ContentText = styled(motion.div)`
  font-size: 18px; line-height: 1.7; color: ${COLORS.textGrey};
`;

const SectionBlock = styled.div` margin-bottom: 100px; `;
const SectionHeading = styled.h2` font-size: 42px; font-weight: 500; margin-bottom: 40px; letter-spacing: -0.02em; `;

const RoleItem = styled.div`
  border-top: 1px solid ${COLORS.border}; padding: 30px 0;
  h4 { font-size: 18px; margin-bottom: 10px; font-weight: 700; }
  p { margin: 0; color: ${COLORS.textGrey}; font-size: 16px; max-width: 800px; line-height: 1.5; }
`;

const FeaturesWrapper = styled.div`
  background: ${COLORS.lightBg};
  margin: 0 -40px 100px -40px; 
  padding: 80px 40px;
  border-radius: 8px;
`;
const BigTextHeading = styled.h2` font-size: 48px; margin-bottom: 40px; font-weight: 500; letter-spacing: -0.03em; color: ${COLORS.text}; `;

const TabList = styled.div` display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 40px; `;

const TabButton = styled.button<{ $active: boolean }>`
  padding: 10px 20px; border: 1px solid ${props => props.$active ? COLORS.blue : '#ddd'};
  background: ${props => props.$active ? COLORS.blue : 'transparent'};
  color: ${props => props.$active ? 'white' : COLORS.text};
  border-radius: 4px; cursor: pointer; font-weight: 500;
  &:hover { border-color: ${COLORS.blue}; }
`;

const FeatureDisplay = styled.div`
  display: grid; grid-template-columns: 1fr 1fr; gap: 40px;
  @media(max-width: 768px){ grid-template-columns: 1fr; }
`;
const FeatureInfo = styled.div`
  display: flex; flex-direction: column; justify-content: center;
  h3 { font-size: 32px; margin-bottom: 20px; line-height: 1.2; }
  p { color: ${COLORS.textGrey}; line-height: 1.6; margin-bottom: 40px; }
`;
const NavControls = styled.div`
  display: flex; gap: 10px;
  button { 
    width: 50px; height: 50px; border: 1px solid #ddd; background: white; 
    cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 20px;
    transition: 0.2s;
    &:hover { border-color: ${COLORS.blue}; color: ${COLORS.blue}; }
  }
`;
const FeatureVisual = styled.div`
  background: ${COLORS.featureBg};
  padding: 60px; display: flex; flex-direction: column; align-items: center; justify-content: center;
  position: relative;
  .phone-container { width: 240px; box-shadow: 0 20px 40px rgba(0,0,0,0.3); border-radius: 32px; overflow: hidden; }
  img { width: 100%; display: block; }
  .caption { margin-top: 20px; color: rgba(255,255,255,0.8); font-size: 13px; }
`;

const FullWidthImage = styled.div`
  width: 100%; height: 500px; background: #333; margin-bottom: 100px;
  img { width: 100%; height: 100%; object-fit: cover; }
`;

/* --- PARTNER SECTION STYLES (EXACT GRID) --- */
const BottomSection = styled.div`
  padding: 120px 0;
  background-color: #fcfcfc;
`;

const WhyGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-top: 1px solid ${COLORS.border};
  @media (max-width: 900px) { grid-template-columns: 1fr; }
`;

const WhyItem = styled.div`
  padding: 50px;
  border-bottom: 1px solid ${COLORS.border};
  
  /* The Magic Border Logic for the Grid Look */
  &:nth-child(odd) { border-right: 1px solid ${COLORS.border}; }
  @media (max-width: 900px) {
    padding: 30px;
    &:nth-child(odd) { border-right: none; }
  }

  .icon-wrapper { color: ${COLORS.blue}; margin-bottom: 24px; }
  h4 { font-size: 24px; color: ${COLORS.blue}; margin-bottom: 16px; font-weight: 500; letter-spacing: -0.02em; }
  p { color: ${COLORS.textGrey}; font-size: 16px; line-height: 1.6; margin: 0; max-width: 95%; }
`;

const FooterSection = styled.div` background: ${COLORS.lightBg}; padding: 100px 0; margin-top: 0; `;
const LinkButton = styled(Link)`
  background: ${COLORS.blue}; color: white; padding: 14px 28px; text-decoration: none; 
  display: flex; align-items: center; gap: 10px; font-weight: 600; border-radius: 4px;
`;
const ProjectsGrid = styled.div` display: grid; grid-template-columns: 1fr 1fr; gap: 40px; `;
const ProjectCard = styled.div`
  background: white; padding: 30px; box-shadow: 0 5px 15px rgba(0,0,0,0.05); border-radius: 4px;
  .meta { color: ${COLORS.blue}; font-size: 13px; font-weight: 700; background: #eef2ff; width: fit-content; padding: 4px 8px; margin-bottom: 15px; }
  h3 { font-size: 28px; margin-bottom: 10px; color: ${COLORS.text}; }
  .tags { color: #999; font-size: 14px; margin-bottom: 20px; }
  img { width: 100%; height: 300px; object-fit: cover; background: #eee; }
`;