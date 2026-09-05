"use client";

import React from "react";
import "./shipping-returns.css";

export default function ShippingReturns() {
  return (
    <main className="shipping-page">

      {/* Page Heading */}
      <section className="shipping-hero">
        <h1>Shipping &amp; Returns</h1>
      </section>

      {/* Main Content */}
      <section className="shipping-content">

        {/* Shipping Policy */}
        <div className="policy-section">
          <h2>Shipping Policy</h2>

          <ul>
            <li>
              Orders will be despatched within 1-2 working days of receipt of order.
            </li>
            <li>
              Orders are despatched through a reputed ecommerce logistics service provider.
            </li>
            <li>
              Customers are sent notification for tracking.
            </li>
            <li>
              For orders of value upto Rs. 499, a shipping charge of Rs. 40 is applicable.
            </li>
            <li>
              For orders of value Rs. 500 and above, no shipping charge is applicable.
            </li>
          </ul>
        </div>

        {/* Cancellation Policy */}
        <div className="policy-section">
          <h2>Cancellation Policy</h2>

          <ul>
            <li>
              If you wish to cancel your order, you can send an email request to{" "}
              <a href="mailto:support@essentiumphygen.com">
                support@essentiumphygen.com
              </a>.
            </li>
            <li>
              Please note that the order cannot be canceled in case your order has already been charged or delivered.
            </li>
            <li>
              The order cannot be cancelled once the payment has been processed.
            </li>
          </ul>
        </div>

        {/* Refund Policy */}
        <div className="policy-section">
          <h2>Refund Policy</h2>

          <p>
            At essentiumphygen.com, we do our best to ensure that you are completely
            satisfied with our products. However, in a rare case of dissatisfaction,
            we are happy to issue a full refund based on the conditions listed below:
          </p>

          <p className="sub-heading">Full refund is offered, if:</p>

          <ul>
            <li>you received a defective item;</li>
            <li>the ordered item(s) is lost or damaged during transit;</li>
            <li>the ordered item(s) is past its expiry date.</li>
            <li>
              Please note: Mode of refund may vary depending on circumstances. If
              the mode of refund is by Credit/Debit Card or Net Banking, please allow
              7 to 15 working days for the credit to appear in your account. While
              we regret any inconvenience caused by this time frame, it is the bank's
              policy that delays the refund timing and we have no control over that.
            </li>
          </ul>

          <p className="sub-heading">How to Request a Refund:</p>

          <p>
            To request a refund, simply email us your order details on{" "}
            <a href="mailto:support@essentiumphygen.com">
              support@essentiumphygen.com
            </a>
            , including the reason why you're requesting a refund. We take customer
            feedback very seriously and use it to constantly improve our quality of service.
          </p>

          <p>
            If you have any queries, do call our help desk at +91 9871144221, email
            us at{" "}
            <a href="mailto:support@essentiumphygen.com">
              support@essentiumphygen.com
            </a>.
          </p>
        </div>

        {/* Return Policy */}
        <div className="policy-section">
          <h2>Return Policy</h2>

          <p>
            We do our best to ensure that the products you order are delivered
            according to the specified details. However, should you receive an
            incomplete order, damaged or incorrect product(s), please notify
            support@essentiumphygen.com immediately or within 2 working days of
            receiving the products, to ensure prompt resolution. Please note that
            essentiumphygen.com will not accept liability for such delivery issues
            if you fail to notify us within 2 working days of receipt.
          </p>

          <p>
            We also understand that various circumstances may arise leading you to
            want to return a product or products that are not defective. In these
            cases, we may allow the return of unopened, unused products after
            deducting a 20% restocking charge, ONLY if you notify us within 5
            working days of receipt.
          </p>

          <p className="sub-heading">Return Policy Exceptions:</p>

          <p>
            Please note that we are unable to offer replacements or exchanges for
            the opened or used items. Also, essentiumphygen.com reserves the right
            to refuse returns (or refunds) for certain products, as marked in the
            respective product pages as
          </p>

          <p className="return-note">
            "Note: This item cannot be returned for a refund or exchange."
          </p>
        </div>

      </section>
    </main>
  );
}