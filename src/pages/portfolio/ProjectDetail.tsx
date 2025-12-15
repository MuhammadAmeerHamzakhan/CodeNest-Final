import React, { useState } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import { 
  ArrowUpRight, ArrowLeft, ArrowRight, 
  Layers, Users, Shield, Cpu, Zap, Layout, Share2 
} from "react-feather";
import { projectsData } from "../../data/portfolioData";

// --- Colors ---
const COLORS = {
  black: "#050505",
  white: "#ffffff",
  blue: "#0045cc",
  lightGrey: "#f8f9fa",
  border: "#e1e1e1",
  textMain: "#111111",
  textMuted: "#555555",
  textLight: "#999999",
  goldAccent: "#c5a34d",
};

// --- Static Data ---
const PARTNER_REASONS = [
  { icon: <Layers size={24}/>, title: "Flexibility & adaptability", desc: "Our team understands the importance of flexibility. We work around your schedule to provide services at a time that's convenient for you." },
  { icon: <Users size={24}/>, title: "Skilled and dedicated team", desc: "Our agency consists of pioneering industry experts and experienced professionals who meet high proficiency standards." },
  { icon: <Zap size={24}/>, title: "Ongoing support", desc: "We're committed to providing excellent support throughout the entire project lifecycle, ensuring seamless cooperation and maintenance." },
  { icon: <Shield size={24}/>, title: "Security and confidentiality", desc: "We take data privacy and security very seriously. We sign non-disclosure agreements (NDA) and guarantee to keep all project information safe." },
  { icon: <Cpu size={24}/>, title: "Growth-focused approach", desc: "Businesses need to constantly adapt and grow. We implement cutting-edge tools that help your business and technology scale for long-term success." },
  { icon: <Layout size={24}/>, title: "Agile methodology", desc: "We value transparency and efficiency. That's why we follow a truly agile approach, remaining flexible and responsive to your needs at all times." },
];

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((p) => p.slug === slug);
  
  const [showSolution, setShowSolution] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  if (!project) return <ErrorState>Project not found</ErrorState>;

  const otherProjects = projectsData.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <PageWrapper initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      
      {/* 1. HERO SECTION */}
      <HeroSection>
        <Container>
          <Breadcrumb>
            <StyledLink to="/portfolio">Portfolio</StyledLink> / {project.category}
          </Breadcrumb>
          <HeroTitle>{project.title}</HeroTitle>
        </Container>
        <HeroImageContainer>
          <HeroImg src={project.heroImage} alt={project.title} />
        </HeroImageContainer>
      </HeroSection>

      {/* 2. INTRO GRID (STORY + SIDEBAR INFO) */}
      <InfoGridSection>
        <Container>
          <InfoGrid>
            {/* Left Column: Story & Toggle */}
            <LeftCol>
              <StoryText>{project.summary}</StoryText>
              
              <ToggleWrapper>
                <ToggleLabel $active={!showSolution} onClick={() => setShowSolution(false)}>Challenge</ToggleLabel>
                <Switch onClick={() => setShowSolution(!showSolution)}>
                  <SwitchBall animate={{ x: showSolution ? 32 : 4 }} transition={{ type: "spring", stiffness: 400, damping: 25 }} />
                </Switch>
                <ToggleLabel $active={showSolution} onClick={() => setShowSolution(true)}>The solution</ToggleLabel>
              </ToggleWrapper>

              <AnimatePresence mode="wait">
                <TextContent
                  key={showSolution ? "sol" : "chal"}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  {showSolution ? project.solution : project.challenge}
                </TextContent>
              </AnimatePresence>
            </LeftCol>

            {/* Right Column: Project Metadata Sidebar */}
            <RightCol>
               <MetaBox>
                 <MetaTitle>Services:</MetaTitle>
                 <MetaList>
                   <li>Mobile App Development</li>
                   <li>MVP Development</li>
                   <li>Quality Assurance</li>
                   <li>Third-party integration</li>
                 </MetaList>
               </MetaBox>

               <MetaBox>
                 <MetaTitle>The team:</MetaTitle>
                 <MetaList>
                   <li>4 Members</li>
                   <li>React Native Developer</li>
                   <li>2 QA Engineers</li>
                   <li>Project Manager</li>
                 </MetaList>
               </MetaBox>

               <MetaBox>
                 <MetaTitle>Technologies:</MetaTitle>
                 <MetaList>
                   <li>Firebase</li>
                   <li>React Native</li>
                   <li>Mapbox</li>
                 </MetaList>
               </MetaBox>

               <MetaBox>
                 <MetaTitle>Timeline:</MetaTitle>
                 <p>July 2024 — Ongoing</p>
               </MetaBox>

               <ShareButton>
                 <Share2 size={16} /> Share Project
               </ShareButton>
            </RightCol>
          </InfoGrid>
        </Container>
      </InfoGridSection>

      {/* 3. USER ROLES */}
      <UserRolesSection>
        <ContainerNarrow>
          <SectionTitleSmall>User role</SectionTitleSmall>
          <RolesList>
            {project.userRoles?.map((role, i) => (
              <RoleItem key={i}>
                <h4>{role.title}</h4>
                <p>{role.desc}</p>
              </RoleItem>
            ))}
          </RolesList>
        </ContainerNarrow>
      </UserRolesSection>

      {/* 4. KEY FEATURES */}
      <FeaturesSection>
        <Container>
          <SectionTitleCentered>Key features</SectionTitleCentered>
          <TabsLabel>/ Features</TabsLabel>
          <FeatureTabs>
            {project.features?.map((f, i) => (
              <TabButton key={i} $active={activeFeature === i} onClick={() => setActiveFeature(i)}>
                {f.title}
              </TabButton>
            ))}
          </FeatureTabs>

          <FeatureCard>
            <FeatureTextSide>
              <AnimatePresence mode="wait">
                <motion.div
                   key={activeFeature}
                   initial={{ opacity: 0, x: -10 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: 10 }}
                   transition={{ duration: 0.2 }}
                >
                  <h3>{project.features?.[activeFeature]?.title}</h3>
                  <p>{project.features?.[activeFeature]?.desc}</p>
                </motion.div>
              </AnimatePresence>

              <NavButtons>
                <NavBtn onClick={() => setActiveFeature(p => p === 0 ? (project.features?.length||1)-1 : p-1)}><ArrowLeft size={20}/></NavBtn>
                <NavBtn onClick={() => setActiveFeature(p => (p+1)%(project.features?.length||1))}><ArrowRight size={20}/></NavBtn>
              </NavButtons>
            </FeatureTextSide>
            
            <FeatureImageSide>
               <PhoneMockup>
                  <img src={project.galleryImages?.[activeFeature] || project.heroImage} alt="Feature" />
               </PhoneMockup>
               <ImageLabel>/ {project.features?.[activeFeature]?.title}</ImageLabel>
            </FeatureImageSide>
          </FeatureCard>
        </Container>
      </FeaturesSection>

      {/* 5. BUSINESS OUTCOMES */}
      <OutcomesSection>
        <ContainerNarrow>
          <SectionTitleCenteredSmall>Business outcomes</SectionTitleCenteredSmall>
          <OutcomesBody>{project.outcomes}</OutcomesBody>
        </ContainerNarrow>
      </OutcomesSection>

      {/* 6. MID-PAGE IMAGE */}
      <MidPageImageWrapper>
         <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Team" />
      </MidPageImageWrapper>

      {/* 7. WHY PARTNER SECTION */}
      <WhyPartnerSection>
        <Container>
           <SectionTitleCentered>Why partner with CodeNest?</SectionTitleCentered>
           <GridContainer>
              {PARTNER_REASONS.map((item, idx) => (
                <GridItem key={idx}>
                   <IconWrapper>{item.icon}</IconWrapper>
                   <h4>{item.title}</h4>
                   <p>{item.desc}</p>
                </GridItem>
              ))}
           </GridContainer>
        </Container>
      </WhyPartnerSection>

      {/* 8. OTHER PROJECTS */}
      <FooterProjects>
        <Container>
           <FooterHeader>
               <h2>Other projects</h2>
               <Link to="/portfolio" className="all-btn">See all projects <ArrowUpRight size={18} /></Link>
           </FooterHeader>
           
           <FooterGrid>
             {otherProjects.map((p) => (
               <ProjectCard key={p.id} to={`/portfolio/${p.slug}`}>
                 <CardContent>
                    <CategoryTag>
                        {p.category} <span className="slash">/</span> {p.tags.split(' / ')[0]}
                    </CategoryTag>
                    <h3>{p.title}</h3>
                    <TechTags>
                       {p.tags.split(' / ').slice(1).map((t,i) => (
                           <span key={i}> / {t}</span>
                       ))}
                    </TechTags>
                 </CardContent>
                 <CardVisual>
                   <div className="clip-shape">
                     <img src={p.heroImage} alt={p.title} />
                   </div>
                 </CardVisual>
               </ProjectCard>
             ))}
           </FooterGrid>
        </Container>
      </FooterProjects>

      {/* 9. CONTACT FORM */}
      <ContactSection>
        <ContainerNarrow>
            <ContactTitle>How can I help you?</ContactTitle>
            <ContactSubtitle>Describe your request and tell me about your project idea.</ContactSubtitle>
            <Form>
                <Row>
                    <Input placeholder="First Name" />
                    <Input placeholder="Last Name" />
                </Row>
                <Row>
                    <Input placeholder="Email" />
                    <Input placeholder="Phone (Optional)" />
                </Row>
                <TextArea placeholder="Tell me more about your project..." />
                <SubmitButton>Send Request</SubmitButton>
            </Form>
        </ContainerNarrow>
      </ContactSection>
    </PageWrapper>
  );
}

// --- STYLED COMPONENTS ---

const PageWrapper = styled(motion.div)`
  background: ${COLORS.white};
  padding-top: 80px;
  width: 100%;
  overflow-x: hidden;
`;

const Container = styled.div`
  max-width: 1300px; margin: 0 auto; padding: 0 40px;
  @media (max-width: 768px) { padding: 0 20px; }
`;
const ContainerNarrow = styled.div`
  max-width: 800px; margin: 0 auto; padding: 0 20px;
`;
const StyledLink = styled(Link)`
  text-decoration: none; color: inherit; font-weight: 500; transition: 0.2s;
  &:hover { color: ${COLORS.blue}; }
`;

/* HERO */
const HeroSection = styled.section` padding-bottom: 60px; `;
const Breadcrumb = styled.div` font-size: 14px; color: ${COLORS.textMuted}; margin-bottom: 30px; `;
const HeroTitle = styled.h1`
  font-size: clamp(40px, 6vw, 72px); font-weight: 500; line-height: 1.05; letter-spacing: -0.04em;
  margin-bottom: 80px; max-width: 1100px; color: ${COLORS.black};
`;
const HeroImageContainer = styled.div`
  width: 100%; height: 75vh; background: #111; overflow: hidden; border-radius: 4px;
`;
const HeroImg = styled.img` width: 100%; height: 100%; object-fit: cover; opacity: 0.95; `;

/* INFO GRID (Story + Sidebar) */
const InfoGridSection = styled.section` padding: 100px 0; `;
const InfoGrid = styled.div`
  display: grid; grid-template-columns: 1.5fr 0.8fr; gap: 80px;
  @media (max-width: 900px) { grid-template-columns: 1fr; gap: 40px; }
`;
const LeftCol = styled.div``;
const RightCol = styled.div` padding-top: 10px; `;
const StoryText = styled.div`
  font-size: 20px; line-height: 1.6; color: ${COLORS.textMain}; margin-bottom: 80px;
`;
const ToggleWrapper = styled.div`
  display: flex; align-items: center; gap: 20px; margin-bottom: 40px;
`;
const ToggleLabel = styled.span<{ $active: boolean }>`
  font-size: 32px; font-weight: 500; letter-spacing: -0.03em; cursor: pointer;
  color: ${(props) => (props.$active ? COLORS.black : "#e0e0e0")};
  transition: color 0.3s ease;
`;
const Switch = styled.div`
  width: 68px; height: 38px; background: ${COLORS.blue}; border-radius: 40px;
  position: relative; cursor: pointer; display: flex; align-items: center; padding: 0 4px;
`;
const SwitchBall = styled(motion.div)`
  width: 30px; height: 30px; background: white; border-radius: 50%; box-shadow: 0 2px 5px rgba(0,0,0,0.2);
`;
const TextContent = styled(motion.div)`
  font-size: 18px; line-height: 1.7; color: ${COLORS.textMuted}; white-space: pre-wrap;
`;

/* SIDEBAR METADATA */
const MetaBox = styled.div` margin-bottom: 40px; `;
const MetaTitle = styled.h5` font-size: 14px; font-weight: 600; color: ${COLORS.black}; margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.05em; `;
const MetaList = styled.ul`
  list-style: none; padding: 0; margin: 0;
  li { font-size: 16px; color: ${COLORS.textMuted}; margin-bottom: 8px; }
`;
const ShareButton = styled.button`
  display: flex; align-items: center; gap: 10px; padding: 10px 20px;
  border: 1px solid ${COLORS.border}; background: transparent; border-radius: 4px;
  font-size: 14px; font-weight: 500; cursor: pointer; transition: 0.2s;
  &:hover { background: ${COLORS.lightGrey}; }
`;

/* USER ROLES */
const UserRolesSection = styled.section` padding: 60px 0; `;
const SectionTitleSmall = styled.h2` font-size: 42px; font-weight: 500; margin-bottom: 50px; letter-spacing: -0.03em; color: ${COLORS.black}; `;
const RolesList = styled.div` display: flex; flex-direction: column; `;
const RoleItem = styled.div`
  border-top: 1px solid ${COLORS.border}; padding: 40px 0;
  h4 { font-size: 20px; font-weight: 600; margin-bottom: 12px; color: ${COLORS.black}; }
  p { font-size: 17px; color: ${COLORS.textMuted}; line-height: 1.6; margin: 0; max-width: 90%; }
`;

/* KEY FEATURES */
const FeaturesSection = styled.section` padding: 100px 0 140px 0; background: ${COLORS.lightGrey}; `;
const SectionTitleCentered = styled.h2` font-size: 56px; text-align: center; margin-bottom: 50px; letter-spacing: -0.03em; color: ${COLORS.black}; `;
const TabsLabel = styled.div` font-size: 14px; color: ${COLORS.textLight}; margin-bottom: 15px; margin-left: 5px; `;
const FeatureTabs = styled.div` display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 40px; `;
const TabButton = styled.button<{ $active: boolean }>`
  padding: 10px 20px; border-radius: 4px; border: 1px solid ${(props) => (props.$active ? COLORS.blue : "#e0e0e0")};
  font-size: 14px; font-weight: 500; cursor: pointer;
  background: ${(props) => (props.$active ? COLORS.blue : "transparent")};
  color: ${(props) => (props.$active ? "white" : COLORS.textMain)};
  transition: all 0.2s ease;
  &:hover { border-color: ${COLORS.blue}; color: ${(props) => (props.$active ? "white" : COLORS.blue)}; }
`;
const FeatureCard = styled.div`
  display: grid; grid-template-columns: 1fr 1fr; background: white; min-height: 500px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.03);
  @media (max-width: 900px) { grid-template-columns: 1fr; }
`;
const FeatureTextSide = styled.div`
  padding: 60px; display: flex; flex-direction: column; justify-content: space-between;
  h3 { font-size: 32px; margin-bottom: 20px; letter-spacing: -0.02em; color: ${COLORS.black}; line-height: 1.2; }
  p { font-size: 16px; line-height: 1.6; color: ${COLORS.textMuted}; max-width: 90%; }
`;
const NavButtons = styled.div` display: flex; gap: 10px; margin-top: 40px; `;
const NavBtn = styled.button`
  width: 44px; height: 44px; display: flex; align-items: center; justify-content: center;
  border: 1px solid ${COLORS.border}; background: transparent; color: ${COLORS.blue}; cursor: pointer;
  transition: all 0.2s;
  &:hover { background: ${COLORS.blue}; color: white; border-color: ${COLORS.blue}; }
`;
const FeatureImageSide = styled.div`
  background: ${COLORS.goldAccent}; position: relative; display: flex; align-items: center; justify-content: center; padding: 40px;
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 60px), calc(100% - 60px) 100%, 0 100%);
`;
const PhoneMockup = styled.div`
  width: 200px; height: auto; border-radius: 24px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.2); background: #000;
  img { width: 100%; display: block; }
`;
const ImageLabel = styled.div` margin-top: 30px; color: rgba(255,255,255,0.9); font-size: 14px; font-weight: 400; `;

/* OUTCOMES & PARTNERS */
const OutcomesSection = styled.section` padding: 140px 0 100px; `;
const SectionTitleCenteredSmall = styled.h2` font-size: 36px; text-align: center; margin-bottom: 50px; color: ${COLORS.black}; letter-spacing: -0.02em; `;
const OutcomesBody = styled.p` font-size: 20px; line-height: 1.8; color: ${COLORS.textMuted}; text-align: left; font-weight: 400; `;
const MidPageImageWrapper = styled.div` width: 100%; height: 60vh; overflow: hidden; margin-bottom: 120px; img { width: 100%; height: 100%; object-fit: cover; } `;
const WhyPartnerSection = styled.section` padding-bottom: 140px; `;
const GridContainer = styled.div` display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid ${COLORS.lightGrey}; `;
const GridItem = styled.div` padding: 50px; border-bottom: 1px solid ${COLORS.lightGrey}; &:nth-child(odd) { border-right: 1px solid ${COLORS.lightGrey}; } `;
const IconWrapper = styled.div` color: ${COLORS.blue}; margin-bottom: 20px; `;

/* FOOTER PROJECTS */
const FooterProjects = styled.section` padding: 100px 0; background-color: ${COLORS.lightGrey}; `;
const FooterHeader = styled.div` display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px; h2 { font-size: 52px; font-weight: 500; color: ${COLORS.black}; letter-spacing: -0.03em; } .all-btn { display: flex; align-items: center; gap: 10px; background: ${COLORS.blue}; color: white; padding: 16px 32px; text-decoration: none; border-radius: 4px; font-weight: 600; transition: background 0.2s; &:hover { background: #003399; } } `;
const FooterGrid = styled.div` display: grid; grid-template-columns: 1fr 1fr; gap: 40px; `;
const ProjectCard = styled(Link)`
  background: white; border-radius: 4px; overflow: hidden; display: flex; flex-direction: column; min-height: 400px;
  box-shadow: 0 5px 20px rgba(0,0,0,0.05); text-decoration: none; transition: transform 0.3s ease;
  &:hover { transform: translateY(-5px); }
`;
const CardContent = styled.div` padding: 40px 40px 20px 40px; h3 { font-size: 32px; margin: 15px 0; font-weight: 500; letter-spacing: -0.02em; color: ${COLORS.black}; } `;
const CategoryTag = styled.div`
  font-size: 14px; font-weight: 600; color: ${COLORS.blue};
  .slash { color: ${COLORS.textLight}; margin: 0 8px; }
`;
const TechTags = styled.div` font-size: 14px; color: ${COLORS.textLight}; margin-bottom: 30px; `;
const CardVisual = styled.div`
  flex-grow: 1; background: #f4f4f4; position: relative; overflow: hidden;
  .clip-shape { width: 100%; height: 100%; clip-path: polygon(0 20%, 100% 0, 100% 100%, 0% 100%); img { width: 100%; height: 100%; object-fit: cover; margin-top: 20px; } }
`;

/* CONTACT FORM */
const ContactSection = styled.section` padding: 100px 0; background: ${COLORS.white}; `;
const ContactTitle = styled.h2` font-size: 48px; margin-bottom: 10px; color: ${COLORS.black}; `;
const ContactSubtitle = styled.p` font-size: 18px; color: ${COLORS.textMuted}; margin-bottom: 50px; `;
const Form = styled.form` display: flex; flex-direction: column; gap: 20px; `;
const Row = styled.div` display: flex; gap: 20px; @media (max-width: 768px) { flex-direction: column; } `;
const Input = styled.input` width: 100%; padding: 15px; border: 1px solid ${COLORS.border}; border-radius: 4px; font-size: 16px; &:focus { border-color: ${COLORS.blue}; outline: none; } `;
const TextArea = styled.textarea` width: 100%; padding: 15px; border: 1px solid ${COLORS.border}; border-radius: 4px; font-size: 16px; min-height: 150px; &:focus { border-color: ${COLORS.blue}; outline: none; } `;
const SubmitButton = styled.button` align-self: flex-start; padding: 16px 40px; background: ${COLORS.blue}; color: white; font-weight: 600; border: none; border-radius: 4px; cursor: pointer; transition: 0.2s; &:hover { background: #003399; } `;
const ErrorState = styled.div` height: 100vh; display: flex; align-items: center; justify-content: center; font-size: 24px; color: ${COLORS.textMuted}; `;