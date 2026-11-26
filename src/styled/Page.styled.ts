import styled from 'styled-components'

export const PageStyled = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 32px;
  min-height: 100vh;
  padding: 0 16px;
  text-align: center;

  h1 {
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: ${({ theme }) => theme.fontSizes.heading};
    font-weight: 400;
    line-height: 1;
    color: ${({ theme }) => theme.colors.text};
  }

  p {
    margin: 0;
    font-size: ${({ theme }) => theme.fontSizes.l};
    color: ${({ theme }) => theme.colors.text};
  }

  a,
  button {
    display: inline-flex;
    align-items: center;
    height: 50px;
    padding: 0 32px;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: ${({ theme }) => theme.fontSizes.l};
    color: ${({ theme }) => theme.colors.buttonText};
    text-decoration: none;
    background-color: ${({ theme }) => theme.colors.primary};
    border: none;
    border-radius: ${({ theme }) => theme.radius.m};
    box-shadow: 0 6px 0 ${({ theme }) => theme.colors.primaryDark};
    cursor: pointer;
  }

  form {
    display: flex;
    gap: 12px;
    width: 100%;
    max-width: 480px;
  }

  input {
    flex: 1;
    height: 50px;
    padding: 0 16px;
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: ${({ theme }) => theme.fontSizes.m};
    color: ${({ theme }) => theme.colors.text};
    background-color: ${({ theme }) => theme.colors.background};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.m};
  }
`