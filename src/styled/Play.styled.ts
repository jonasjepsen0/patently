import styled from 'styled-components'
import { PageStyled } from './Page.styled'

export const PlayStyled = styled(PageStyled)`
  gap: 16px;
  padding: 72px 16px 24px;

  .progress {
    position: absolute;
    top: 18px;
    left: 24px;
    line-height: 44px;
    font-size: ${({ theme }) => theme.fontSizes.m};
    font-weight: 600;
    letter-spacing: 0.1em;
    color: ${({ theme }) => theme.colors.muted};
  }

  img {
    min-width: min(480px, 100%);
    max-width: 100%;
    max-height: calc(100vh - 170px);
    padding: 8px;
    object-fit: contain;
    background-color: #ffffff;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.m};
  }

  form {
    position: relative;
  }

  .answer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    width: 100%;
    max-width: 480px;
  }

  .message {
    position: absolute;
    top: 100%;
    left: 0;
    margin-top: 4px;
    font-size: ${({ theme }) => theme.fontSizes.m};
    color: ${({ theme }) => theme.colors.muted};
  }
`