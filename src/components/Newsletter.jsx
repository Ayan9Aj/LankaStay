// Importing React and useState hook to create the functional component and manage input state
import React, { useState } from "react";
// Importing toast to show a confirmation notification when a user subscribes
import toast from "react-hot-toast";

// Newsletter component displays the email subscription section and feature highlights
const Newsletter = () => {
  // State to store the user's entered email address
  const [email, setEmail] = useState("");

  // Handles form submission, shows a success toast, and clears the input field
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Please enter a valid email address");
      return;
    }
    toast.success("Subscribed successfully! Check your inbox for exclusive hotel deals.");
    setEmail("");
  };

  return (
    // Main outer container div: aligns the 3 columns horizontally on desktop (md:flex-row) and vertically on mobile (flex-col)
    <div className="py-12 flex md:flex-row flex-col border border-gray-500/30 rounded-lg items-start md:items-center justify-between gap-5 text-sm max-w-5xl mx-auto bg-white p-8">
      
      {/* Left column div: wraps the subscription heading, description, and email input form */}
      <div className="max-w-md w-full">
        {/* Main heading of the newsletter section */}
        <h1 className="text-3xl font-semibold text-gray-700">Subscribe to our newsletter</h1>
        
        {/* Subtitle paragraph explaining the newsletter */}
        <p className="text-gray-500 mt-2">
          Get exclusive hotel deals, seasonal travel discounts, and curated destination guides delivered straight to your inbox.
        </p>
        
        {/* Form wrapper: places the email input box and Subscribe button side-by-side and handles submission */}
        <form onSubmit={handleSubscribe} className="flex items-center gap-4 mt-10">
          {/* Email input field where users enter their email address */}
          <input
            className="py-2 px-3 w-full outline-none focus:border-indigo-500/60 transition max-w-64 border border-gray-500/30 rounded-md"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
          
          {/* Submit button to subscribe to the newsletter */}
          <button
            type="submit"
            className="bg-primary px-6 py-2 rounded text-white font-medium cursor-pointer"
          >
            Subscribe
          </button>
        </form>
      </div>

      {/* Middle column div: displays the "Weekly articles" feature block */}
      <div className="space-y-4 md:max-w-48">
        {/* Header row div: aligns the calendar icon and "Weekly articles" heading horizontally */}
        <div className="flex items-center gap-3">
          {/* Icon wrapper div: gives a light gray rounded background box to the icon */}
          <div className="bg-gray-500/10 w-max p-2.5 rounded">
            {/* Calendar SVG icon representing weekly articles */}
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.834 20.167H9.167c-3.457 0-5.186 0-6.26-1.074s-1.074-2.802-1.074-6.26V11c0-3.457 0-5.185 1.074-6.26 1.074-1.073 2.803-1.073 6.26-1.073h3.667c3.456 0 5.185 0 6.259 1.074s1.074 2.802 1.074 6.26v1.833c0 3.457 0 5.185-1.074 6.259-.599.599-1.401.864-2.593.981M6.417 3.667V2.292m9.167 1.375V2.292m4.125 5.958H9.854m-8.02 0h3.552" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          {/* Subheading for the first feature */}
          <h3 className="text-base font-medium text-gray-800">Weekly articles</h3>
        </div>
        {/* Description paragraph for the "Weekly articles" feature */}
        <p className="text-gray-500">
          Receive handpicked travel stories, top-rated hotel reviews, and weekend getaway ideas every week.
        </p>
      </div>

      {/* Right column div: displays the "No spam" feature block */}
      <div className="space-y-4 md:max-w-48">
        {/* Header row div: aligns the hand/no-spam icon and "No spam" heading horizontally */}
        <div className="flex items-center gap-3">
          {/* Icon wrapper div: gives a light gray rounded background box to the icon */}
          <div className="bg-gray-500/10 w-max p-2.5 rounded">
            {/* Hand SVG icon representing the no-spam guarantee */}
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.834 3.208v6.875-5.958a1.375 1.375 0 1 1 2.75 0v5.958-3.208a1.375 1.375 0 1 1 2.75 0v7.791a5.5 5.5 0 0 1-5.5 5.5H11.8a5.5 5.5 0 0 1-3.76-1.486l-4.546-4.261a1.594 1.594 0 1 1 2.218-2.291l1.623 1.623V5.958a1.375 1.375 0 1 1 2.75 0v4.125-6.875a1.375 1.375 0 1 1 2.75 0" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          {/* Subheading for the second feature */}
          <h3 className="text-base font-medium text-gray-800">No spam</h3>
        </div>
        {/* Description paragraph for the "No spam" feature */}
        <p className="text-gray-500">
          We respect your inbox. Only valuable travel offers and booking updates—unsubscribe anytime with one click.
        </p>
      </div>

    </div>
  );
};

// Exporting Newsletter component so it can be imported in Home or other pages
export default Newsletter;