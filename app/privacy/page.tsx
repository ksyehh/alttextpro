export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-2 sm:px-3 lg:px-4 py-8 sm:py-12">
        <div className="rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 sm:p-8">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Privacy Policy
          </h1>
          <div className="space-y-6 mt-6">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              Your Privacy Matters
            </h2>
            <p className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
              We respect your privacy and are committed to protecting your personal information.
            </p>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                Information We Collect
              </h3>
              <p className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
                We may collect information you provide when creating an account or using our services, such as your email address and uploaded content.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                How We Use Information
              </h3>
              <p className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
                We use your information to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
                <li>Provide and improve our services</li>
                <li>Process your requests</li>
                <li>Communicate important updates</li>
                <li>Enhance security and prevent abuse</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                Data Security
              </h3>
              <p className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
                We take reasonable measures to protect your information from unauthorized access, disclosure, or misuse.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                Third-Party Services
              </h3>
              <p className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
                Our service may rely on trusted third-party providers for authentication, payments, analytics, or AI processing. These providers handle data according to their own privacy policies.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                Changes to This Policy
              </h3>
              <p className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
                We may update this Privacy Policy from time to time. Continued use of the service indicates acceptance of the latest version.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                Contact
              </h3>
              <p className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">
                If you have any questions about this Privacy Policy, please contact us.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}