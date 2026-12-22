import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | AW Delivery",
  description:
    "Privacy Policy for AW Delivery, a delivery service available in selected service locations in Nigeria.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-200">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-10 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
          <div className="inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
            AW Delivery
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Privacy Policy
          </h1>

          <div className="mt-4 space-y-1 text-sm text-slate-400">
            <p>
              <span className="font-semibold text-slate-300">
                Effective Date:
              </span>{" "}
              December 22, 2026
            </p>

            <p>
              <span className="font-semibold text-slate-300">
                Last Updated:
              </span>{" "}
              September 8, 2026
            </p>
          </div>

          <p className="mt-6 max-w-3xl text-base leading-7 text-slate-300">
            This Privacy Policy explains how AW Delivery collects, uses,
            stores, protects, and shares information when you use the AW
            Delivery mobile application and related delivery services.
          </p>
        </header>

        <div className="space-y-6">
          {/* 1 */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              1. Introduction
            </h2>

            <div className="mt-4 space-y-4 leading-7 text-slate-300">
              <p>
                Welcome to <strong className="text-white">AW Delivery</strong>{" "}
                ("AW Delivery", "we", "us", or "our").
              </p>

              <p>
                AW Delivery is a delivery service application that allows
                customers to request deliveries from participating restaurants
                and shops and to request rider delivery services within selected service locations in Nigeria.
              </p>

              <p>
                This Privacy Policy explains how we collect, use, store,
                protect, and share information when you use the AW Delivery
                mobile application (the "App") and related services.
              </p>

              <p>
                By using the App, you acknowledge the practices described in
                this Privacy Policy.
              </p>
            </div>
          </section>

          {/* 2 */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              2. Information We Collect
            </h2>

            <div className="mt-4 space-y-7 leading-7 text-slate-300">
              <p>
                We collect information that is reasonably necessary to provide,
                process, and support our delivery services.
              </p>

              <div>
                <h3 className="text-lg font-bold text-white">
                  2.1 Name
                </h3>

                <p className="mt-2">
                  When you place an order, we may collect your name.
                </p>

                <p className="mt-3">We use your name to:</p>

                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Identify the customer associated with an order;</li>
                  <li>
                    Help restaurants, shops, riders, and AW Delivery staff
                    fulfill your order;
                  </li>
                  <li>
                    Communicate with you regarding your delivery when
                    necessary.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">
                  2.2 Phone Number
                </h3>

                <p className="mt-2">
                  We may collect your phone number when you place an order or
                  request a rider.
                </p>

                <p className="mt-3">Your phone number may be used to:</p>

                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Contact you regarding your order or delivery;</li>
                  <li>Help coordinate pickup and delivery;</li>
                  <li>Resolve delivery problems;</li>
                  <li>Provide customer support.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">
                  2.3 Delivery and Pickup Information
                </h3>

                <p className="mt-2">
                  When you place an order or request a rider, we collect
                  information about the relevant delivery locations.
                </p>

                <p className="mt-3">This may include:</p>

                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Pickup address;</li>
                  <li>Drop-off or delivery address;</li>
                  <li>Latitude and longitude coordinates;</li>
                  <li>
                    Location information entered or selected by you;
                  </li>
                  <li>Information generated when you search for an address.</li>
                </ul>

                <p className="mt-3">This information is used to:</p>

                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Determine pickup and delivery locations;</li>
                  <li>
                    Calculate delivery distance and applicable delivery
                    charges;
                  </li>
                  <li>Help riders complete deliveries;</li>
                  <li>Display maps and locations;</li>
                  <li>Process and manage orders.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">
                  2.4 Device Location
                </h3>

                <p className="mt-2">
                  The App may request access to your device's location while
                  you are using features that require your current location.
                </p>

                <p className="mt-3">
                  For example, location may be used to help identify a pickup
                  or drop-off point and to support delivery-related mapping.
                </p>

                <p className="mt-3">
                  The App's current implementation requests foreground location
                  access. We do not intentionally collect your location
                  continuously in the background.
                </p>

                <p className="mt-3">
                  You can manage location permissions through your device
                  settings. Disabling location access may prevent some
                  location-based features from functioning properly.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">
                  2.5 Order Information
                </h3>

                <p className="mt-2">
                  When you place an order, we may collect and store information
                  such as:
                </p>

                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Restaurant or shop selected;</li>
                  <li>Items ordered;</li>
                  <li>Item quantities;</li>
                  <li>Item prices;</li>
                  <li>Order subtotal;</li>
                  <li>Delivery charges, where applicable;</li>
                  <li>Total order amount;</li>
                  <li>Delivery address;</li>
                  <li>Customer name and phone number;</li>
                  <li>Delivery notes;</li>
                  <li>Order status;</li>
                  <li>Order creation and update times.</li>
                </ul>

                <p className="mt-4">
                  For rider requests, we may also process information such as:
                </p>

                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Selected rider or bike/service information;</li>
                  <li>Pickup location;</li>
                  <li>Drop-off location;</li>
                  <li>Delivery distance;</li>
                  <li>Delivery-service amount.</li>
                </ul>

                <p className="mt-4">
                  We use this information to process, manage, fulfill, and
                  support your order.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">
                  2.6 Payment Information
                </h3>

                <p className="mt-2">
                  AW Delivery supports payment processing through third-party
                  payment providers, including Paystack.
                </p>

                <p className="mt-3">
                  When you choose to pay through Paystack, payment information
                  is processed through Paystack's payment infrastructure.
                </p>

                <p className="mt-3">
                  AW Delivery's application and backend may receive and store
                  information associated with a transaction, such as:
                </p>

                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Payment status;</li>
                  <li>Transaction amount;</li>
                  <li>Payment method;</li>
                  <li>Paystack transaction/reference number.</li>
                </ul>

                <p className="mt-4">
                  Based on the current implementation of the App, AW Delivery
                  does not intentionally store your full card number, card
                  security code (CVV), card PIN, or other full payment-card
                  credentials on its own servers.
                </p>

                <p className="mt-3">
                  Payment processing may involve Paystack and other financial
                  or payment service providers as necessary to complete,
                  verify, secure, or support the transaction.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">
                  2.7 Notifications
                </h3>

                <p className="mt-2">
                  The App may request permission to send notifications.
                </p>

                <p className="mt-3">
                  If you grant notification permission, the App may obtain a
                  notification token provided by the notification service used
                  by the App.
                </p>

                <p className="mt-3">
                  Notifications may be used to support service-related
                  communication and other functionality provided by the App.
                </p>

                <p className="mt-3">
                  You can disable notification permissions through your device
                  settings.
                </p>

                <p className="mt-3">
                  The current implementation obtains an Expo notification token
                  when permission is granted. The App does not currently
                  intentionally store that token in the AW Delivery backend.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">
                  2.8 Delivery Notes
                </h3>

                <p className="mt-2">
                  If you enter a note or special instruction when placing an
                  order, we may collect and store that information as part of
                  the order.
                </p>

                <p className="mt-3">
                  Please avoid including unnecessary sensitive personal
                  information in delivery notes.
                </p>
              </div>
            </div>
          </section>

          {/* 3 */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              3. How We Use Your Information
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              We may use the information described above to:
            </p>

            <ol className="mt-3 list-decimal space-y-2 pl-6 leading-7 text-slate-300">
              <li>Process and fulfill orders;</li>
              <li>Arrange restaurant, shop, and rider deliveries;</li>
              <li>Determine pickup and delivery locations;</li>
              <li>
                Calculate delivery distance and applicable charges;
              </li>
              <li>Communicate with customers regarding orders;</li>
              <li>Process and verify payments;</li>
              <li>Provide customer support;</li>
              <li>Track order status;</li>
              <li>Prevent fraud, abuse, and unauthorized activity;</li>
              <li>Maintain and secure our systems;</li>
              <li>Troubleshoot technical problems;</li>
              <li>Improve the reliability and functionality of the App;</li>
              <li>Comply with applicable legal obligations.</li>
            </ol>
          </section>

          {/* 4 */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              4. How We Share Information
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              We do not sell your personal information. We may share
              information when reasonably necessary to provide the services
              you request.
            </p>

            <div className="mt-6 space-y-6 leading-7 text-slate-300">
              <div>
                <h3 className="text-lg font-bold text-white">
                  4.1 Restaurants and Shops
                </h3>

                <p className="mt-2">
                  When you order from a participating restaurant or shop,
                  information necessary to fulfill the order may be provided to
                  that restaurant or shop.
                </p>

                <p className="mt-3">This may include:</p>

                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Customer name;</li>
                  <li>Phone number;</li>
                  <li>Delivery address;</li>
                  <li>Order details;</li>
                  <li>Delivery notes;</li>
                  <li>Order status and related information.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">
                  4.2 Riders and Delivery Personnel
                </h3>

                <p className="mt-2">
                  Information necessary to complete a delivery may be made
                  available to the rider or delivery personnel handling your
                  order.
                </p>

                <p className="mt-3">This may include:</p>

                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Customer name;</li>
                  <li>Phone number;</li>
                  <li>Pickup location;</li>
                  <li>Drop-off or delivery location;</li>
                  <li>Relevant order information;</li>
                  <li>Delivery notes;</li>
                  <li>Information necessary to coordinate the delivery.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">
                  4.3 Payment Providers
                </h3>

                <p className="mt-2">
                  We use third-party payment providers such as Paystack to
                  process payments.
                </p>

                <p className="mt-3">
                  Payment providers may process payment and transaction
                  information necessary to complete, verify, secure, and
                  support transactions.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">
                  4.4 Mapping and Geocoding Providers
                </h3>

                <p className="mt-2">
                  The App uses mapping and geocoding services, including
                  Mapbox, to support location search and mapping functionality.
                </p>

                <p className="mt-3">
                  Information relating to location searches or geolocation may
                  be processed by these providers when their services are used.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">
                  4.5 Service Providers
                </h3>

                <p className="mt-2">
                  We may use trusted third-party service providers to help
                  operate our technology infrastructure, hosting, security,
                  communications, customer support, or other business
                  functions.
                </p>

                <p className="mt-3">
                  These providers may access personal information only as
                  reasonably necessary to perform services for us and subject
                  to appropriate safeguards where applicable.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">
                  4.6 Legal and Safety Reasons
                </h3>

                <p className="mt-2">
                  We may disclose information when reasonably necessary to:
                </p>

                <ul className="mt-2 list-disc space-y-1 pl-6">
                  <li>Comply with applicable law;</li>
                  <li>Respond to lawful requests from authorities;</li>
                  <li>
                    Protect the rights, property, or safety of AW Delivery,
                    customers, riders, restaurants, shops, or others;
                  </li>
                  <li>
                    Investigate fraud, abuse, security incidents, or
                    unauthorized activity;
                  </li>
                  <li>Enforce our terms or policies.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 5 */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              5. Third-Party Services
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              The App uses certain third-party services and technologies to
              provide its functionality.
            </p>

            <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-300">
              <li>
                <strong className="text-white">Paystack</strong> for payment
                processing;
              </li>
              <li>
                <strong className="text-white">Mapbox</strong> for location
                search and geocoding;
              </li>
              <li>
                <strong className="text-white">Expo notification services</strong>{" "}
                for notification functionality;
              </li>
              <li>
                <strong className="text-white">Expo and React Native</strong>{" "}
                technologies used to operate the mobile application.
              </li>
            </ul>

            <p className="mt-4 leading-7 text-slate-300">
              These third parties may process information according to their
              own privacy policies and terms.
            </p>
          </section>

          {/* 6 */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              6. Location Information
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              Location information is an important part of AW Delivery's
              functionality.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              We may use location information to:
            </p>

            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-slate-300">
              <li>Identify pickup locations;</li>
              <li>Identify delivery locations;</li>
              <li>Calculate delivery distances;</li>
              <li>Calculate delivery charges where applicable;</li>
              <li>Display locations on maps;</li>
              <li>Help riders complete deliveries.</li>
            </ul>

            <p className="mt-4 leading-7 text-slate-300">
              The App may use your device's foreground location when you grant
              the required permission.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              You may disable location access through your device settings.
              Some App functionality may not work correctly if location access
              is disabled.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              AW Delivery does not intentionally use background location
              tracking in the current version of the App.
            </p>
          </section>

          {/* 7 */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              7. Data Retention
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              We retain personal information only for as long as reasonably
              necessary to provide our services, maintain business and
              transaction records, resolve disputes, prevent fraud, maintain
              security, comply with legal obligations, and enforce applicable
              agreements.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              Order and transaction information may need to be retained for
              legitimate business, accounting, security, fraud-prevention, or
              legal purposes.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              When personal information is no longer reasonably necessary for
              these purposes, we will take reasonable steps to delete it,
              anonymize it, or otherwise dispose of it securely, subject to
              applicable legal or legitimate retention requirements.
            </p>
          </section>

          {/* 8 */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              8. Data Deletion and Your Rights
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              You may request deletion of personal information associated with
              your use of AW Delivery.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              Because the current customer version of the App does not require
              customers to create an account, there may not be a customer
              account to delete.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              However, you may request deletion of personal information
              associated with your orders by contacting AW Delivery through
              the privacy contact mechanism provided on our website.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              When we receive a valid deletion request, we will review the
              request and delete information that we are not required or
              permitted to retain.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              Certain information may need to be retained where necessary for:
            </p>

            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-slate-300">
              <li>Legal compliance;</li>
              <li>Financial or accounting records;</li>
              <li>Fraud prevention;</li>
              <li>Security;</li>
              <li>Dispute resolution;</li>
              <li>
                Establishing, exercising, or defending legal claims.
              </li>
            </ul>
          </section>

          {/* 9 */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              9. Security
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              We take reasonable technical and organizational measures to
              protect personal information against unauthorized access,
              alteration, disclosure, loss, or destruction.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              These measures may include:
            </p>

            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-slate-300">
              <li>Access controls;</li>
              <li>Authentication and authorization mechanisms;</li>
              <li>Secure server infrastructure;</li>
              <li>Encryption or secure transmission where appropriate;</li>
              <li>
                Reasonable safeguards for payment and transaction information;
              </li>
              <li>Monitoring and maintenance of our systems.</li>
            </ul>

            <p className="mt-4 leading-7 text-slate-300">
              However, no internet transmission or electronic storage system
              can be guaranteed to be completely secure.
            </p>
          </section>

          {/* 10 */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              10. Children's Privacy
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              AW Delivery is not designed to knowingly collect personal
              information from children who are below the minimum age
              permitted under applicable law.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              We do not knowingly request unnecessary personal information from
              children.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              If you believe that a child has provided personal information to
              us without appropriate authorization, please contact us so that
              we can review the situation and take appropriate action.
            </p>
          </section>

          {/* 11 */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              11. Cookies and Similar Technologies
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              The mobile App does not use browser cookies as a primary
              mechanism for providing its core delivery functionality.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              Third-party services integrated with the App may use their own
              technologies or identifiers as necessary to provide their
              services.
            </p>
          </section>

          {/* 12 */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              12. Advertising
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              The current version of the AW Delivery App does not intentionally
              use personal information for targeted advertising.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              We do not sell customer personal information to advertisers.
            </p>
          </section>

          {/* 13 */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              13. Analytics
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              The current version of the AW Delivery App does not intentionally
              use a third-party advertising or analytics SDK to build
              advertising profiles from customer information.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              If this changes in a future version, this Privacy Policy will be
              updated as appropriate.
            </p>
          </section>

          {/* 14 */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              14. International and Third-Party Processing
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              Some service providers used by AW Delivery may process
              information on servers or systems located outside Nigeria.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              Where information is processed by third-party service providers,
              we take reasonable steps to use providers and arrangements that
              are appropriate for the services they provide and the information
              being processed.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              Third-party providers may also have their own privacy and
              data-protection obligations.
            </p>
          </section>

          {/* 15 */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              15. Changes to This Privacy Policy
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              We may update this Privacy Policy from time to time to reflect
              changes to:
            </p>

            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-slate-300">
              <li>The App;</li>
              <li>Our services;</li>
              <li>Our data practices;</li>
              <li>Third-party services;</li>
              <li>Applicable legal or regulatory requirements.</li>
            </ul>

            <p className="mt-4 leading-7 text-slate-300">
              When we make material changes, we may update the "Last Updated"
              date at the top of this Privacy Policy and provide additional
              notice where appropriate.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              You should periodically review this Privacy Policy for changes.
            </p>
          </section>

          {/* 16 */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              16. Contact Us
            </h2>

            <div className="mt-4 space-y-4 leading-7 text-slate-300">
              <p>
                If you have questions, concerns, requests, or complaints regarding this Privacy Policy or the way AW Delivery handles personal information, contact us using the details below.
              </p>

              <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <p className="font-bold text-white">AW Delivery</p>
                <p className="mt-2">Email: <a href="mailto:autawaziridelivery@gmail.com" className="font-semibold text-indigo-400 underline">autawaziridelivery@gmail.com</a></p>
                <p className="mt-2">Phone / WhatsApp: <a href="tel:+2348100415118" className="font-semibold text-indigo-400 underline">+234 810 041 5118</a></p>

                <p className="mt-2">
                  Website:{" "}
                  <a
                    href="https://awdelivery.cloud"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-indigo-400 underline decoration-indigo-400/40 underline-offset-4 transition hover:text-indigo-300"
                  >
                    awdelivery.cloud
                  </a>
                </p>
              </div>
            </div>
          </section>

          {/* 17 */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              17. Third-Party Privacy Policies
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              For information about how third-party providers process personal
              information, you may also review their respective privacy
              documentation.
            </p>

            <p className="mt-4 leading-7 text-slate-300">
              This Privacy Policy applies to AW Delivery's handling of
              information in connection with the AW Delivery App and does not
              replace the privacy policies of third-party services.
            </p>
          </section>

          {/* 18 */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl sm:p-8">
            <h2 className="text-2xl font-bold text-white">
              18. Acceptance
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              By using AW Delivery, you acknowledge that you have read and
              understood this Privacy Policy and understand how your
              information may be collected, used, stored, and shared as
              described above.
            </p>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} AW Delivery. All rights reserved.</p>

          <p className="mt-2">
            Privacy Policy · AW Delivery · Nigeria
          </p>
        </footer>
      </div>
    </main>
  );
}

