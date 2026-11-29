import styled from 'styled-components'

export const ProfileStyled = styled.div`
  form {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-weight: 600;
  }

  input {
    height: 50px;
    padding: 0 16px;
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: ${({ theme }) => theme.fontSizes.m};
    color: ${({ theme }) => theme.colors.text};
    background-color: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.m};
  }

  input::placeholder {
    color: ${({ theme }) => theme.colors.muted};
  }

  button {
    height: 50px;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: ${({ theme }) => theme.fontSizes.l};
    color: ${({ theme }) => theme.colors.buttonText};
    background-color: ${({ theme }) => theme.colors.primary};
    border: none;
    border-radius: ${({ theme }) => theme.radius.m};
    box-shadow: 0 6px 0 ${({ theme }) => theme.colors.primaryDark};
    cursor: pointer;
  }
`