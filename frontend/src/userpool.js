import { CognitoUserPool } from 'amazon-cognito-identity-js';

const poolData = {
  UserPoolId: 'ap-southeast-2_CeaLGIhug', 
  ClientId: '4q5ku9fbo3ade6qcigodsuqrfc', 
};

export default new CognitoUserPool(poolData);
