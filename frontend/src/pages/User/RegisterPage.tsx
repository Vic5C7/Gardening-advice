import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { CognitoUserAttribute, CognitoUser } from 'amazon-cognito-identity-js';
import userpool from '../../userpool'; // Ensure correct path for userpool

// Styled components (same as your existing style)
const BackButton = styled.button`
  background-color: #4CAF50;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 20px;
  font-size: 16px;
  cursor: pointer;
  margin: 20px 0;
  text-align: center;
  font-weight: bold;
  &:hover {
    background-color: #45a049;
  }
  &:focus {
    outline: none;
  }
`;

const SignUpContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #DCDCDC;
`;

const SignUpForm = styled.form`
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

const FormTitle = styled.h2`
  margin-bottom: 20px;
  text-align: center;
  font-size: 24px;
  color: #333;
`;

const InputField = styled.input`
  width: 100%;
  padding: 15px;
  margin-bottom: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  outline: none;
  &:focus {
    border-color: #4CAF50;
  }
`;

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

const PasswordPolicy = styled.div`
  margin-top: -10px;
  margin-bottom: 20px;
  font-size: 14px;
  color: #666;
  text-align: left;
  width: 100%;

  ul {
    padding-left: 20px;
  }

  li {
    margin-bottom: 5px;
  }
`;

const SignUp = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  // Send sign-up request with Cognito and send verification code
  const handleSignUp = () => {
    const attributeList = [];
    attributeList.push(new CognitoUserAttribute({
      Name: 'email',
      Value: email,
    }));

    if (password !== confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    userpool.signUp(email, password, attributeList, null, (err, data) => {
      if (err) {
        //console.log(err);
        setError("Couldn't sign up. Please ensure your password meets the policy.");
      } else {
        //console.log('Verification code sent:', data);
        setIsCodeSent(true);
        alert('Verification code sent to your email.');
      }
    });
  };

  // Verify the code entered by the user
  const handleVerifyCode = () => {
    const cognitoUser = new CognitoUser({
      Username: email,
      Pool: userpool,
    });

    cognitoUser.confirmRegistration(verificationCode, true, (err, result) => {
      if (err) {
        //console.log(err);
        setError('Verification failed. Please try again.');
      } else {
        //console.log('Verification successful:', result);
        alert('Account verified successfully! You can now log in.');
        navigate('/login');
      }
    });
  };

  return (
    <SignUpContainer>
      <BackButton onClick={handleBack}>&lt; Back</BackButton>
      <SignUpForm>
        <FormTitle>Sign Up</FormTitle>
        {error && <ErrorMessage>{error}</ErrorMessage>}

        <InputField
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isCodeSent}
        />
        <InputField
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isCodeSent}
        />
         <PasswordPolicy>
          Password requirement:
          <ul>
            <li>Contains at least 1 number</li>
            <li>Contains at least 1 special character</li>
            <li>Contains at least 1 uppercase letter</li>
            <li>Contains at least 1 lowercase letter</li>
          </ul>
        </PasswordPolicy>
        <InputField
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          disabled={isCodeSent}
        />

        {!isCodeSent && (
          <SubmitButton type="button" onClick={handleSignUp}>
            Sign Up
          </SubmitButton>
        )}

        {isCodeSent && (
          <>
            <InputField
              type="text"
              placeholder="Enter Verification Code"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
            />
            <SubmitButton type="button" onClick={handleVerifyCode}>
              Verify Code
            </SubmitButton>
          </>
        )}
      </SignUpForm>
    </SignUpContainer>
  );
};

export default SignUp;