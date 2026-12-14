import React from 'react';
import styled from 'styled-components';
import { useLocation } from 'react-router-dom';
import { useSanityQuery, queries } from '../hooks/useSanity';

const HomeContainer = styled.div`
  position: relative;
  z-index: 50;
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  font-family: 'Moderat';
  text-align: center;
  pointer-events: none; // Let clicks pass through to TVirusBackground
  padding: 1rem;
  
  @media (max-width: 768px) {
    padding: 0.5rem;
    height: 100vh;
    min-height: -webkit-fill-available; /* Better mobile viewport handling */
  }
`;

const ContentBox = styled.div`
  background: rgba(0, 0, 0, 0.3);
  padding: 2rem 3rem;
  border-radius: 15px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  max-width: 600px;
  margin: 0 auto;
  pointer-events: auto; // Content box can receive clicks
  
  opacity: ${props => props.showContent ? 1 : 0};
  transform: ${props => props.showContent ? 'translateY(0)' : 'translateY(20px)'};
  transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  
  @media (max-width: 768px) {
    padding: 1.5rem 2rem;
    max-width: 90%;
    margin: 0 auto;
    border-radius: 12px;
  }
  
  @media (max-width: 480px) {
    padding: 1rem 1.5rem;
    max-width: 95%;
    border-radius: 10px;
  }
`;

const Title = styled.h1`
  font-size: ${props => props.isSubpage ? '3rem' : '4rem'};
  font-weight: 700;
  margin-bottom: 1rem;
  text-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
  letter-spacing: 2px;
  line-height: 1.2;
  
  @media (max-width: 768px) {
    font-size: ${props => props.isSubpage ? '2rem' : '2.5rem'};
    letter-spacing: 1px;
    margin-bottom: 0.8rem;
  }
  
  @media (max-width: 480px) {
    font-size: ${props => props.isSubpage ? '1.8rem' : '2rem'};
    letter-spacing: 0.5px;
    margin-bottom: 0.6rem;
    line-height: 1.3;
  }
`;

const Subtitle = styled.p`
  font-size: ${props => props.isSubpage ? '1.2rem' : '1.5rem'};
  font-weight: 400;
  max-width: 600px;
  margin: 0 auto;
  opacity: 0.8;
  line-height: 1.6;
  
  @media (max-width: 768px) {
    font-size: ${props => props.isSubpage ? '1rem' : '1.2rem'};
    line-height: 1.5;
    max-width: 90%;
  }
  
  @media (max-width: 480px) {
    font-size: ${props => props.isSubpage ? '0.9rem' : '1rem'};
    line-height: 1.4;
    max-width: 95%;
  }
`;

const SectionIndicator = styled.div`
  position: absolute;
  top: 2rem;
  left: 2rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 1px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  pointer-events: auto;
`;

// Static fallbacks used when Sanity has no data yet
const FALLBACKS = {
  '/about': {
    title: 'About',
    subtitle:
      'Designer turned developer exploring the intersection of film theory, media studies, and interaction design through computational art and creative coding.',
  },
  '/work': {
    title: 'Work',
    subtitle:
      'Navigate through the branches to explore performance art, film practices, and collaborative projects spanning cinema, digital media, and live performance.',
  },
  '/contact': {
    title: 'Contact',
    subtitle:
      'Connect through various platforms and channels. Available for collaboration, discussions about media art, and project inquiries.',
  },
  '/experiments': {
    title: 'Experiments',
    subtitle:
      'Computational explorations in interactive design, particle systems, and generative art investigating the boundaries between code and creativity.',
  },
};

const SLUG_MAP = {
  '/about': 'about',
  '/work': 'work',
  '/contact': 'contact',
  '/experiments': 'experiments',
};

const Home = () => {
  const location = useLocation();

  const slug = SLUG_MAP[location.pathname] || null;
  const { data: pageData } = useSanityQuery(
    slug ? queries.page : null,
    slug ? { slug } : {}
  );

  const getSectionContent = () => {
    const fallback = FALLBACKS[location.pathname];
    if (!fallback) {
      return { title: 'Parsa Azari', subtitle: 'Creative Developer', showContent: false };
    }
    return {
      title: pageData?.title || fallback.title,
      subtitle: pageData?.subtitle || fallback.subtitle,
      showContent: true,
    };
  };

  const content = getSectionContent();
  const isSubpage = location.pathname !== '/';

  return (
    <HomeContainer>
      {isSubpage && (
        <SectionIndicator>
          {location.pathname.substring(1).toUpperCase()}
        </SectionIndicator>
      )}
      
      <ContentBox showContent={content.showContent}>
        <Title isSubpage={isSubpage}>{content.title}</Title>
        <Subtitle isSubpage={isSubpage}>
          {content.subtitle}
        </Subtitle>
      </ContentBox>
    </HomeContainer>
  );
};

export default Home; 