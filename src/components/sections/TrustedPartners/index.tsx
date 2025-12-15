"use client";

import React from "react";
import styled from "styled-components";

// --- Types ---
type PartnerItem = {
  id: string;
  title: string;
  desc: string;
  badge?: string;
  imgSrc: string;
  isRound?: boolean; // Styling helper for round vs rectangular logos
};

// --- Data Configuration (Updated with Local Paths) ---
const partners: PartnerItem[] = [
  {
    id: "iso9001",
    title: "ISO 9001",
    desc: "Certified to comply with the international standards of quality management.",
    badge: "ISO-certified",
    // file: public/images/iso-9001.png
    imgSrc: "/images/iso-9001.png",
    isRound: true,
  },
  {
    id: "clutch",
    title: "Clutch",
    desc: "4.9 of 5 (17 reviews)",
    badge: "★ 4.9 of 5",
    // file: public/images/clutch-logo.png
    imgSrc: "/images/clutch-logo.png",
  },
  {
    id: "upwork",
    title: "Upwork",
    desc: "Job Success Upwork's Top Rated Agency.",
    badge: "★ 100% Job Success",
    // file: public/images/upwork-logo.png
    imgSrc: "/images/upwork-logo.png",
  },
  {
    id: "gbta",
    title: "GBTA",
    desc: "Member of Global Travel Business Association.",
    // file: public/images/gbta-logo.png
    imgSrc: "/images/gbta-logo.png",
  },
  {
    id: "techuk",
    title: "techUK",
    desc: "Member of the UK's technology trade association.",
    // file: public/images/techuk-logo.png
    imgSrc: "/images/techuk-logo.png",
  },
  {
    id: "itukraine",
    title: "IT Ukraine Association",
    desc: "Members of the largest IT Community in Ukraine.",
    // file: public/images/it-ukraine.png
    imgSrc: "/images/it-ukraine.png", 
  },
  {
    id: "iso27001",
    title: "ISO/IEC 27001:2022",
    desc: "Certified to comply with the international standards of information security.",
    // file: public/images/iso-27001.png
    imgSrc: "/images/iso-27001.png", 
    isRound: true,
  },
  {
    id: "webflow",
    title: "Webflow Experts",
    desc: "Confirmation that we provide high-quality services.",
    // file: public/images/webflow-expert.png
    imgSrc: "/images/webflow-expert.png", 
    isRound: true,
  },
  {
    id: "scrum",
    title: "Professional Scrum Master™ I",
    desc: "The certificate confirms the successful use of Scrum by our project managers.",
    // file: public/images/psm-scrum.png
    imgSrc: "/images/psm-scrum.png", 
    isRound: true,
  },
  {
    id: "googlecloud",
    title: "Google Cloud Certified",
    desc: "Cloud Digital Leader.",
    // file: public/images/google-cloud.png
    imgSrc: "/images/google-cloud.png", 
  },
  {
    id: "aws-arch",
    title: "AWS Certified",
    desc: "AWS Solutions Architect Associate.",
    // file: public/images/aws-arch.png
    imgSrc: "/images/aws-arch.png", 
    isRound: true,
  },
  {
    id: "aws-sys",
    title: "AWS Certified",
    desc: "AWS SysOps Administrator Associate.",
    // file: public/images/aws-sysops.png
    imgSrc: "/images/aws-sysops.png", 
    isRound: true,
  },
  {
    id: "clutch-award-1",
    title: "Top Clutch Award",
    desc: "Top app developers in supply chain, logistics & transport.",
    // file: public/images/clutch-award-supply.png
    imgSrc: "/images/clutch-award-supply.png", 
    isRound: true,
  },
  {
    id: "clutch-award-2",
    title: "Top Clutch Award",
    desc: "Top app developers in hospitality & leisure.",
    // file: public/images/clutch-award-hosp.png
    imgSrc: "/images/clutch-award-hosp.png", 
    isRound: true,
  },
  {
    id: "clutch-award-3",
    title: "Top Clutch Award",
    desc: "Top app developers in GPS, navigation & GIS.",
    // file: public/images/clutch-award-gps.png
    imgSrc: "/images/clutch-award-gps.png", 
    isRound: true,
  },
];

export default function TrustedPartners() {
  return (
    <Section>
      <Container>
        {/* --- Header --- */}
        <HeaderWrapper>
          <IconWrapper>
            {/* Minimalist Blue Grid Icon */}
             <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
               <path d="M4 4H10V10H4V4Z" fill="#1C53D6"/>
               <path d="M14 4H20V10H14V4Z" fill="#1C53D6" fillOpacity="0.25"/>
               <path d="M4 14H10V20H4V14Z" fill="#1C53D6" fillOpacity="0.25"/>
               <path d="M14 14H20V20H14V14Z" fill="#1C53D6"/>
             </svg>
          </IconWrapper>
          <SectionTitle>Trusted software partner</SectionTitle>
        </HeaderWrapper>

        {/* --- Grid Layout --- */}
        <GridContainer>
          {partners.map((p) => (
            <Card key={p.id}>
              {/* Optional Badge (Top Right) */}
              {p.badge && <Badge>{p.badge}</Badge>}
              
              <ContentRow>
                {/* Image on Left */}
                <LogoWrapper>
                  <StyledImg 
                    src={p.imgSrc} 
                    alt={p.title} 
                    loading="lazy"
                    $isRound={p.isRound}
                    onError={(e) => {
                      // Fallback ensures layout doesn't break if image is missing
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </LogoWrapper>
                
                {/* Text on Right */}
                <TextWrapper>
                  <CardTitle>{p.title}</CardTitle>
                  <CardDesc>{p.desc}</CardDesc>
                </TextWrapper>
              </ContentRow>
            </Card>
          ))}
        </GridContainer>
      </Container>
    </Section>
  );
}

// --- STYLED COMPONENTS ---

const Section = styled.section`
  padding: 100px 0;
  background-color: #ffffff;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  color: #121212;
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
`;

// --- Header Styles ---
const HeaderWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 60px;
`;

const IconWrapper = styled.div`
  margin-bottom: 24px;
  width: 50px;
  height: 50px;
  background-color: #F0F4FC;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const SectionTitle = styled.h2`
  font-size: 46px;
  font-weight: 500;
  color: #1a1a1a;
  margin: 0;
  text-align: center;
  letter-spacing: -1.2px;

  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

// --- Grid Styles ---
const GridContainer = styled.div`
  display: grid;
  background-color: #E6E6E6; 
  gap: 1px;
  border: 1px solid #E6E6E6;
  grid-template-columns: repeat(3, 1fr);

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

// --- Card Styles ---
const Card = styled.div`
  background-color: #ffffff;
  padding: 40px 32px;
  position: relative;
  min-height: 180px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  
  transition: all 0.2s ease;
  &:hover {
    box-shadow: 0 10px 40px rgba(0,0,0,0.06);
    z-index: 10;
    transform: translateY(-2px);
  }
`;

const Badge = styled.div`
  position: absolute;
  top: 24px;
  right: 24px;
  background-color: #EEF4FF;
  color: #3B82F6;
  font-size: 11px;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  line-height: 1;
`;

const ContentRow = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 24px;
`;

const LogoWrapper = styled.div`
  flex-shrink: 0;
  width: 50px; 
  height: 50px;
  display: flex;
  align-items: center; 
  justify-content: center;
`;

const StyledImg = styled.img<{ $isRound?: boolean }>`
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  transform: ${props => props.$isRound ? 'scale(1.1)' : 'scale(1)'};
`;

const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding-top: 2px;
`;

const CardTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #101010;
  margin: 0 0 10px 0;
  line-height: 1.2;
`;

const CardDesc = styled.p`
  font-size: 14px;
  color: #686868;
  margin: 0;
  line-height: 1.6;
  font-weight: 400;
  max-width: 300px;
`;