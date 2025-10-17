import { Resend } from 'resend';
import dotenv from 'dotenv';

dotenv.config();

// Resend Configuration
const resend = new Resend(process.env.RESEND_API_KEY);

// Verify the API key
const verifyResend = async () => {
  try {
    // Test the API key by making a simple request
    const domains = await resend.domains.list();
    console.log('✅ Resend API key is valid and configured successfully');
    console.log(`📧 Resend domains available: ${domains.data?.length || 0}`);
  } catch (error) {
    console.error('❌ Resend configuration error:', error.message);
    if (error.message.includes('Invalid API key')) {
      console.error('🔑 Please check your RESEND_API_KEY environment variable');
    }
  }
};

// Verify on startup
verifyResend();

// Export the resend instance
export default resend;
