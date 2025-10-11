import * as SibApiV3Sdk from '@sendinblue/client';
import dotenv from 'dotenv';

dotenv.config();

// Initialize Brevo API client
const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

// Set API key
apiInstance.setApiKey(SibApiV3Sdk.TransactionalEmailsApiApiKeys.apiKey, process.env.BREVO_API_KEY);

console.log('📧 Brevo API Key:', process.env.BREVO_API_KEY ? '✅ Present' : '❌ Missing');

// Verify the API key by testing connection
const verifyBrevo = async () => {
  try {
    // Test API key by getting account info
    const accountApi = new SibApiV3Sdk.AccountApi();
    accountApi.setApiKey(SibApiV3Sdk.AccountApiApiKeys.apiKey, process.env.BREVO_API_KEY);
    
    const accountInfo = await accountApi.getAccount();
    console.log('✅ Brevo API key is valid and configured successfully');
    console.log(`📧 Brevo Account: ${accountInfo.body.email}`);
  } catch (error) {
    console.error('❌ Brevo configuration error:', error);
    if (error.message && (error.message.includes('Unauthorized') || error.message.includes('401'))) {
      console.error('🔑 Please check your BREVO_API_KEY environment variable');
    }
  }
};

// Verify on startup
verifyBrevo();

// Export the API instance
export default apiInstance;
