import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { authenticate } from '../../services/authenticate'; 

// Back button styled component
const BackButton = styled.button`
  background-color: #4CAF50;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 20px;
  font-size: 16px;
  cursor: pointer;
  margin: 20px 0;
  display: inline-block;
  text-align: center;
  font-weight: bold;

  &:hover {
    background-color: #45a049;
  }

  &:focus {
    outline: none;
  }
`;

// Container for the whole login page with updated background
const LoginContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #DCDCDC;
`;

// Login form styled component
const LoginForm = styled.form`
  background-color: #fff;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

// Title styled component
const FormTitle = styled.h2`
  margin-bottom: 20px;
  text-align: center;
  font-size: 24px;
  color: #333;
`;

// Input field styled component
const InputField = styled.input`
  width: 100%;
  padding: 15px;
  margin-bottom: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  outline: none;
  &:focus {
    border-color: #007bff;
  }
`;

// Button for submit
const SubmitButton = styled.button`
  width: 100%;
  padding: 15px;
  background-color: #4CAF50;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
  &:hover {
    background-color: #45a049;
  }
`;

// Register link styled component
const RegisterLink = styled(Link)`
  margin-top: 10px;
  text-align: center;
  color: #007bff;
  &:hover {
    text-decoration: underline;
  }
`;

// Error message styled component
const ErrorMessage = styled.div`
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
  padding: 10px;
  border-radius: 5px;
  width: 100%;
  text-align: center;
  margin-bottom: 15px;
`;

const InfoText = styled.p`
  color: blue;
  font-size: 14px;
  margin-bottom: 20px;
`;

function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { plantID } = location.state || {};

  const handleBack = () => {
    navigate(-1);
  };

  const handleLogin = () => {
    authenticate(username, password)
      .then((data) => {
        setError('');
        //console.log("Login successful:", data); 
  
        // Safely access email
        const email = data.idToken.payload.email || data.attributes.email || username;
        
        // Construct game URL with the email and plantID
        const gameUrl = `http://plants-5c7.s3-website-ap-southeast-2.amazonaws.com/?email=${encodeURIComponent(email)}&plantID=${plantID}`;
        
        window.location.href = gameUrl; // Redirect to the game page
      })
      .catch((err) => {
        //console.log("Login failed", err);
        setError('Invalid username or password');
      });
  };
  
  return (
    <LoginContainer>
      <BackButton onClick={handleBack}>&lt; Back</BackButton>
      <InfoText>
        After entering the game, the direction key controls the movement of characters, 
        the C key picks up the seeds, and the F is planted.
      </InfoText>
      <LoginForm>
        <FormTitle>Login</FormTitle>
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <InputField
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
        />
        <InputField
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <SubmitButton type="button" onClick={handleLogin}>
          Login
        </SubmitButton>
        <RegisterLink to="/register">Create an account</RegisterLink>
      </LoginForm>
    </LoginContainer>
  );
}

export default LoginPage;
