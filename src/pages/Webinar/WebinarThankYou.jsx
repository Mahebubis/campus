import React from 'react';
import { CheckCircle } from 'lucide-react';

const WebinarThankYou = ({ onClose }) => {
  return (
    <div className="
      bg-white 
      rounded-xl sm:rounded-2xl 
      shadow-xl sm:shadow-2xl 
      p-5 sm:p-8 md:p-12 
      text-center
      w-full
      max-h-[90vh]
      overflow-y-auto
    ">
      {/* Icon */}
      <CheckCircle className="
        w-14 h-14 
        sm:w-16 sm:h-16 
        md:w-20 md:h-20 
        text-green-500 
        mx-auto 
        mb-3 sm:mb-4
      " />

      {/* Heading */}
      <h1 className="
        text-xl 
        sm:text-2xl 
        md:text-4xl 
        font-bold 
        text-gray-800 
        mb-3 sm:mb-4
      ">
        Thank You for Registering!
      </h1>

      {/* Description */}
      <p className="
        text-sm 
        sm:text-base 
        md:text-lg 
        text-gray-600 
        mb-5 sm:mb-6
      ">
        We're excited to have you join our webinar on{' '}
        <span className="font-semibold text-blue-600">
          7th January at 7 PM
        </span>
      </p>

      {/* What's Next */}
      <div className="
        bg-blue-50 
        rounded-lg sm:rounded-xl 
        p-4 sm:p-6 
        mb-5 sm:mb-6 
        text-left
      ">
        <h3 className="
          text-base 
          sm:text-lg 
          md:text-xl 
          font-semibold 
          text-gray-800 
          mb-3
        ">
          What's Next?
        </h3>

        <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold">✓</span>
            <span>Check your email for the webinar link</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold">✓</span>
            <span>Add the event to your calendar</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold">✓</span>
            <span>Reminder will be sent 30 minutes before</span>
          </li>
        </ul>
      </div>

      {/* Close Button */}
      <button
        onClick={onClose}
        className="
          w-full sm:w-auto
          bg-gradient-to-r from-blue-600 to-purple-600 
          text-white 
          px-6 sm:px-10 
          py-3 
          text-sm sm:text-base
          rounded-lg 
          font-semibold 
          hover:shadow-lg 
          transition
          active:scale-95
        "
      >
        Close
      </button>
    </div>
  );
};

export default WebinarThankYou;
