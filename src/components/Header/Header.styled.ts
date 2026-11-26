import styled from 'styled-components'

export const HeaderStyled = styled.header`
  position: absolute;
  top: 18px;
  right: 24px;
  display: flex;
  gap: 8px;

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 46px;
    height: 44px;
    padding: 0;
    color: ${({ theme }) => theme.colors.text};
    background-color: ${({ theme }) => theme.colors.background};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.m};
    cursor: pointer;
  }

  svg {
    width: 20px;
    height: 20px;
  }
`