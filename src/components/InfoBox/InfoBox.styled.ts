import styled from 'styled-components'

export const InfoBoxStyled = styled.table`
  position: absolute;
  bottom: 24px;
  right: 24px;
  border-collapse: collapse;
  background-color: ${({ theme }) => theme.colors.background};

  th,
  td {
    padding: 8px 12px;
    font-size: ${({ theme }) => theme.fontSizes.xs};
    text-align: left;
    text-transform: uppercase;
    border: 1px solid ${({ theme }) => theme.colors.border};
  }

  th {
    font-weight: 400;
    letter-spacing: 0.1em;
    color: ${({ theme }) => theme.colors.muted};
  }

  td {
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
  }

  .project {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: ${({ theme }) => theme.fontSizes.s};
    font-weight: 400;
  }

  @media (max-width: 560px) {
    display: none;
  }
`