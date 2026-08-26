"use client";

import { useState } from "react";

export default function AccountPage() {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  return (
    <main className="min-h-screen bg-transparent px-5 py-20 md:px-8 md:py-24 lg:px-14">

      <div className="mx-auto max-w-[1100px]">

        {/* =====================================================
            PAGE HEADING
        ====================================================== */}

        <div className="mb-10 text-center">

          <div className="mb-3 flex items-center justify-center gap-3">

            <span className="h-px w-8 bg-[#C9A24D]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#367968]">
              My Account
            </span>

            <span className="h-px w-8 bg-[#C9A24D]" />

          </div>

          <h1 className="text-3xl font-semibold text-[#075B3A] md:text-4xl">
            My Profile
          </h1>

          <p className="mx-auto mt-3 max-w-[520px] text-sm leading-6 text-[#657269]">
            Manage your personal information and keep your account details
            up to date.
          </p>

        </div>


        {/* =====================================================
            PROFILE CARD
        ====================================================== */}

        <div
          className="
            mx-auto
            max-w-[850px]
            overflow-hidden
            rounded-[24px]
            border
            border-[#DCE9DF]
            bg-white/85
            shadow-[0_12px_40px_rgba(7,91,58,0.07)]
            backdrop-blur-sm
          "
        >

          {/* =================================================
              PROFILE HEADER
          ================================================== */}

          <div
            className="
              flex
              flex-col
              items-center
              gap-5
              border-b
              border-[#E5ECE7]
              px-6
              py-8
              sm:flex-row
              sm:px-9
            "
          >

            {/* PROFILE ICON */}

            <div
              className="
                flex
                h-20
                w-20
                shrink-0
                items-center
                justify-center
                rounded-full
                border
                border-[#C9A24D]/50
                bg-[#EDF6F0]
                text-[#08785F]
                shadow-[0_5px_18px_rgba(7,91,58,0.08)]
              "
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  cx="12"
                  cy="8"
                  r="3.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />

                <path
                  d="M5 20c.7-3.5 3.1-5.5 7-5.5s6.3 2 7 5.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>


            {/* PROFILE TITLE */}

            <div className="text-center sm:text-left">

              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C9A24D]">
                Personal Information
              </p>

              <h2 className="mt-1 text-xl font-semibold text-[#075B3A]">
                Your Profile
              </h2>

              <p className="mt-1 text-sm text-[#657269]">
                Update your personal details below.
              </p>

            </div>

          </div>


          {/* =================================================
              PROFILE FORM
          ================================================== */}

          <div className="px-6 py-8 sm:px-9">

            <div className="grid gap-5 md:grid-cols-2">


              {/* FIRST NAME */}

              <div>

                <label
                  htmlFor="firstName"
                  className="mb-2 block text-xs font-semibold text-[#52665A]"
                >
                  First Name
                </label>

                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  value={profile.firstName}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your first name"
                  className="
                    w-full
                    rounded-xl
                    border
                    border-[#DCE9DF]
                    bg-[#F8FAF8]
                    px-4
                    py-3
                    text-sm
                    text-[#17251D]
                    outline-none
                    transition-all
                    duration-300
                    placeholder:text-[#9AA59F]
                    focus:border-[#08785F]
                    focus:bg-white
                    focus:ring-2
                    focus:ring-[#08785F]/10
                    disabled:cursor-default
                    disabled:opacity-80
                  "
                />

              </div>


              {/* LAST NAME */}

              <div>

                <label
                  htmlFor="lastName"
                  className="mb-2 block text-xs font-semibold text-[#52665A]"
                >
                  Last Name
                </label>

                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  value={profile.lastName}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your last name"
                  className="
                    w-full
                    rounded-xl
                    border
                    border-[#DCE9DF]
                    bg-[#F8FAF8]
                    px-4
                    py-3
                    text-sm
                    text-[#17251D]
                    outline-none
                    transition-all
                    duration-300
                    placeholder:text-[#9AA59F]
                    focus:border-[#08785F]
                    focus:bg-white
                    focus:ring-2
                    focus:ring-[#08785F]/10
                    disabled:cursor-default
                    disabled:opacity-80
                  "
                />

              </div>


              {/* EMAIL */}

              <div>

                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-semibold text-[#52665A]"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={profile.email}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your email address"
                  className="
                    w-full
                    rounded-xl
                    border
                    border-[#DCE9DF]
                    bg-[#F8FAF8]
                    px-4
                    py-3
                    text-sm
                    text-[#17251D]
                    outline-none
                    transition-all
                    duration-300
                    placeholder:text-[#9AA59F]
                    focus:border-[#08785F]
                    focus:bg-white
                    focus:ring-2
                    focus:ring-[#08785F]/10
                    disabled:cursor-default
                    disabled:opacity-80
                  "
                />

              </div>


              {/* PHONE */}

              <div>

                <label
                  htmlFor="phone"
                  className="mb-2 block text-xs font-semibold text-[#52665A]"
                >
                  Phone Number
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={profile.phone}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your phone number"
                  className="
                    w-full
                    rounded-xl
                    border
                    border-[#DCE9DF]
                    bg-[#F8FAF8]
                    px-4
                    py-3
                    text-sm
                    text-[#17251D]
                    outline-none
                    transition-all
                    duration-300
                    placeholder:text-[#9AA59F]
                    focus:border-[#08785F]
                    focus:bg-white
                    focus:ring-2
                    focus:ring-[#08785F]/10
                    disabled:cursor-default
                    disabled:opacity-80
                  "
                />

              </div>

            </div>


            {/* =================================================
                ACTION BUTTONS
            ================================================== */}

            <div
              className="
                mt-8
                flex
                flex-col
                gap-3
                border-t
                border-[#E5ECE7]
                pt-6
                sm:flex-row
                sm:justify-end
              "
            >

              {!isEditing ? (

                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="
                    inline-flex
                    items-center
                    justify-center
                    rounded-full
                    bg-[#08785F]
                    px-7
                    py-3
                    text-sm
                    font-semibold
                    text-white
                    transition-all
                    duration-300
                    hover:bg-[#075B3A]
                    hover:shadow-[0_8px_20px_rgba(7,91,58,0.18)]
                  "
                >
                  Edit Profile
                </button>

              ) : (

                <>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="
                      rounded-full
                      border
                      border-[#DCE9DF]
                      bg-white
                      px-7
                      py-3
                      text-sm
                      font-semibold
                      text-[#52665A]
                      transition-all
                      duration-300
                      hover:border-[#08785F]
                      hover:text-[#075B3A]
                    "
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={handleSave}
                    className="
                      rounded-full
                      bg-[#08785F]
                      px-7
                      py-3
                      text-sm
                      font-semibold
                      text-white
                      transition-all
                      duration-300
                      hover:bg-[#075B3A]
                      hover:shadow-[0_8px_20px_rgba(7,91,58,0.18)]
                    "
                  >
                    Save Changes
                  </button>
                </>

              )}

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}