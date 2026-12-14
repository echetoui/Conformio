/**
 * Submit trial form data using Formspree
 * This is a serverless solution that doesn't require a backend.
 */

export interface TrialFormData {
  fullName: string;
  email: string;
  companyName: string;
  teamSize: string;
  objectives: string[];
  utmSource?: string;
  _gotcha?: string;
}

const DEFAULT_FORMSPREE_ID = 'xrbpvpod';

/**
 * Submit trial form using Formspree.
 * Uses VITE_FORMSPREE_ID when configured, with fallback to the shared Formspree ID.
 */
export async function submitTrialForm(
  data: TrialFormData
): Promise<{ success: boolean; error?: string }> {
  try {
    // Honeypot anti-spam : ignorer silencieusement les soumissions automatisées
    if (data._gotcha && data._gotcha.trim().length > 0) {
      return { success: true };
    }

    const formspreeId = import.meta.env.VITE_FORMSPREE_ID || DEFAULT_FORMSPREE_ID;

    const formattedData = {
      fullName: data.fullName,
      email: data.email,
      companyName: data.companyName,
      teamSize: data.teamSize,
      objectives: data.objectives.join(', '),
      utmSource: data.utmSource || 'direct',
      _gotcha: data._gotcha || '',
      _subject: 'New Trial Form Submission - Conformio',
      _replyto: data.email,
    };

    const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(formattedData),
    });

    if (!response.ok) {
      return {
        success: false,
        error: 'Failed to submit form. Please try again.',
      };
    }

    return { success: true };
  } catch {
    return {
      success: false,
      error: 'An error occurred while submitting the form.',
    };
  }
}
