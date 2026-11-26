import styled from 'styled-components'

export const HeroStyled = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 0 16px;
  text-align: center;

  h1 {
    position: relative;
    margin: 0 0 0.28em;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: ${({ theme }) => theme.fontSizes.title};
    font-weight: 400;
    line-height: 1;
    color: ${({ theme }) => theme.colors.text};
  }

  h1::before {
    content: attr(data-text);
    position: absolute;
    top: 0.055em;
    left: 0.055em;
    z-index: -1;
    color: transparent;
    -webkit-text-stroke: 1.5px ${({ theme }) => theme.colors.border};
  }

  p {
    margin: 0 0 58px;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: ${({ theme }) => theme.fontSizes.l};
    color: ${({ theme }) => theme.colors.text};
  }

  a {
    display: inline-flex;
    align-items: center;
    gap: 16px;
    padding: 21px 52px;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: ${({ theme }) => theme.fontSizes.xxl};
    line-height: 1;
    color: ${({ theme }) => theme.colors.buttonText};
    text-decoration: none;
    background-color: ${({ theme }) => theme.colors.primary};
    border-radius: ${({ theme }) => theme.radius.m};
    box-shadow: 0 8px 0 ${({ theme }) => theme.colors.primaryDark};
  }

  a::before {
    content: '';
    width: 11px;
    height: 13px;
    background-color: currentColor;
    clip-path: polygon(0 0, 100% 50%, 0 100%);
  }

  .cards {
    display: flex;
    gap: 10px;
    margin: 35px 0 0;
    padding: 0;
    list-style: none;
  }

  .cards li {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 52px;
    height: 64px;
    font-size: ${({ theme }) => theme.fontSizes.xl};
    font-weight: 700;
    color: ${({ theme }) => theme.colors.muted};
    background-color: ${({ theme }) => theme.colors.surface};
    border: 1px dashed ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.s};
  }

  .cards .active {
    color: ${({ theme }) => theme.colors.primary};
    background-color: ${({ theme }) => theme.colors.highlight};
    border: 2px solid ${({ theme }) => theme.colors.primary};
  }

  @media (max-width: 960px) {
    h1 {
      font-size: 6rem;
    }
  }

  @media (max-width: 560px) {
    h1 {
      font-size: 3.75rem;
    }
  }
`