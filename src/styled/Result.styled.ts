import styled from 'styled-components'
import { PageStyled } from './Page.styled'

export const ResultStyled = styled(PageStyled)`
  gap: 24px;
  padding: 72px 16px 24px;

  .score {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: ${({ theme }) => theme.fontSizes.xxl};
    color: ${({ theme }) => theme.colors.primary};
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 100%;
    max-width: 480px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 8px;
    text-align: left;
    background-color: ${({ theme }) => theme.colors.surface};
    border: 1px dashed ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.m};
  }

  .correct {
    background-color: ${({ theme }) => theme.colors.highlight};
    border: 2px solid ${({ theme }) => theme.colors.primary};
  }

  img {
    width: 56px;
    height: 56px;
    padding: 4px;
    object-fit: contain;
    background-color: #ffffff;
    border-radius: ${({ theme }) => theme.radius.s};
  }

  .text {
    flex: 1;
  }

  h2 {
    margin: 0;
    font-size: ${({ theme }) => theme.fontSizes.m};
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
  }

  li p {
    font-size: ${({ theme }) => theme.fontSizes.s};
    color: ${({ theme }) => theme.colors.muted};
  }

  .status {
    font-family: ${({ theme }) => theme.fonts.heading};
    color: ${({ theme }) => theme.colors.text};
  }
`