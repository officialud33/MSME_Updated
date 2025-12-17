import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  return (
    <>
      <nav className={`bg-blue`}>
        <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
          <div className="relative flex h-16 items-center justify-between">
            <div className="flex flex-1 items-center justify-between pr-5">
              <div className="flex shrink-0 items-center">
                <img onClick={() => navigate('/')} src="https://msmeregistration.in/static/media/navLogo.f48f282d409cc0f5873b.webp"
                  alt="Company Logo" className="h-16 w-[170px] cursor-pointer" />
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="flex space-x-4">
                <div className="relative inline-block text-left">
                  <button onClick={() => {
                    document.getElementById('dropdownMenu1')?.classList?.toggle('hidden')
                    document.getElementById('dropdownMenu2')?.classList?.add('hidden')
                  }} className="inline-flex w-full justify-center gap-x-1.5 px-3 py-2 text-sm font-semibold text-white rounded-md">
                    Registration
                    <svg viewBox="0 0 20 20" fill="currentColor" className="-mr-1 h-5 w-5 text-white">
                      <path d="M5.23 7.21a.75.75 0 011.06 0L10 10.94l3.72-3.73a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.23 8.27a.75.75 0 010-1.06z" />
                    </svg>
                  </button>

                  <div id="dropdownMenu1" className="hidden absolute right-0 mt-2 w-65 rounded-md bg-white shadow-lg z-10">
                    <div className="py-1">
                      <span onClick={() => {
                        navigate('/udyam-registration');
                        document.getElementById('dropdownMenu1')?.classList?.toggle('hidden')
                      }} className="cursor-pointer px-4 py-2 text-sm text-black hover:bg-gray-100 flex"><img src="../src/assets\RightAngleIcon.png" className="h-5 w-[14px] mr-2" />Udyam Registration Form</span>
                      <span onClick={() => {
                        navigate('/udyam-re-registration');
                        document.getElementById('dropdownMenu1')?.classList?.toggle('hidden')
                      }} className="cursor-pointer px-4 py-2 text-sm text-black hover:bg-gray-100 flex" ><img src="../src/assets\RightAngleIcon.png" className="h-5 w-[14px] mr-2" />Udyam Re-Registration Form</span>
                      <span onClick={() => {
                        navigate('/udyam-cancel');
                        document.getElementById('dropdownMenu1')?.classList?.toggle('hidden')
                      }} className="cursor-pointer px-4 py-2 text-sm text-black hover:bg-gray-100 flex"><img src="../src/assets\RightAngleIcon.png" className="h-5 w-[14px] mr-2" />Cancel Udyam Registration Form</span>
                      <span onClick={() => {
                        navigate('/udyam-forgot');
                        document.getElementById('dropdownMenu1')?.classList?.toggle('hidden')
                      }} className="cursor-pointer px-4 py-2 text-sm text-black hover:bg-gray-100 flex "><img src="../src/assets\RightAngleIcon.png" className="h-5 w-[14px] mr-2" />Forgot Udyam Registration Form</span>
                    </div>
                  </div>
                </div>
                <div className="relative inline-block text-left">
                  <button onClick={() => {
                    document.getElementById('dropdownMenu2')?.classList?.toggle('hidden')
                    document.getElementById('dropdownMenu1')?.classList?.add('hidden')
                  }} className="inline-flex w-full justify-center gap-x-1.5 px-3 py-2 text-sm font-semibold text-white rounded-md">
                    Certificate
                    <svg viewBox="0 0 20 20" fill="currentColor" className="-mr-1 h-5 w-5 text-white">
                      <path d="M5.23 7.21a.75.75 0 011.06 0L10 10.94l3.72-3.73a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.23 8.27a.75.75 0 010-1.06z" />
                    </svg>
                  </button>

                  <div id="dropdownMenu2" className="hidden absolute right-0 mt-2 w-55 rounded-md bg-white shadow-lg z-10">
                    <div className="py-1">
                      <span onClick={() => {
                        navigate('/udyam-update');
                        document.getElementById('dropdownMenu2')?.classList?.toggle('hidden')
                      }} className="cursor-pointer px-4 py-2 text-sm text-black hover:bg-gray-100 flex"><img src="../src/assets\RightAngleIcon.png" className="h-5 w-[14px] mr-2" />Update Udyam Certificate</span>
                      <span onClick={() => {
                        navigate('/udyam-print');
                        document.getElementById('dropdownMenu2')?.classList?.toggle('hidden')
                      }} className="cursor-pointer px-4 py-2 text-sm text-black hover:bg-gray-100 flex"><img src="../src/assets\RightAngleIcon.png" className="h-5 w-[14px] mr-2" />Print Udyam Certificate</span>
                      <span onClick={() => {
                        navigate('/udyog-print');
                        document.getElementById('dropdownMenu2')?.classList?.toggle('hidden')
                      }} className="cursor-pointer px-4 py-2 text-sm text-black hover:bg-gray-100 flex"><img src="../src/assets\RightAngleIcon.png" className="h-5 w-[14px] mr-2" />Udyog Print Certificate</span>
                      <span onClick={() => {
                        navigate('/sample');
                        document.getElementById('dropdownMenu2')?.classList?.toggle('hidden')
                      }} className="cursor-pointer px-4 py-2 text-sm text-black hover:bg-gray-100 flex"><img src="../src/assets\RightAngleIcon.png" className="h-5 w-[14px] mr-2" />Sample Certificate</span>
                    </div>
                  </div>
                </div>
                <div className="relative inline-block text-left">
                  <button onClick={() => {
                    document.getElementById('dropdownMenu1')?.classList?.add('hidden')
                    document.getElementById('dropdownMenu2')?.classList?.add('hidden')
                    navigate("/contact-us")
                  }} className="inline-flex w-full justify-center gap-x-1.5 px-3 py-2 text-sm font-semibold text-white rounded-md">
                    Contact us
                  </button>
                </div>
                <div className="relative inline-block text-left">
                  <button onClick={() => {
                    document.getElementById('dropdownMenu1')?.classList?.add('hidden')
                    document.getElementById('dropdownMenu2')?.classList?.add('hidden')
                    navigate('/blogs')
                  }} className="inline-flex w-full justify-center gap-x-1.5 px-3 py-2 text-sm font-semibold text-white rounded-md">
                    Blogs
                  </button>
                </div>
              </div>
            </div>
            <button
              className="md:hidden sm:hidden block text-white"
              onClick={() => {
                document.getElementById('mobile-menu')?.classList?.toggle('hidden')
              }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2"
                viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
        {/* Mobile Menu */}
        {
          <div id="mobile-menu" className="md:hidden hidden ">
            <div className="relative block text-left">
              <button onClick={() => {
                document.getElementById('mobile-dropdownMenu1')?.classList?.toggle('hidden')
                document.getElementById('mobile-dropdownMenu2')?.classList?.add('hidden')
              }} className="inline-flex w-full justify-center gap-x-1.5 px-3 py-2 text-sm font-semibold text-white rounded-md">
                Registration
                <svg viewBox="0 0 20 20" fill="currentColor" className="-mr-1 h-5 w-5 text-white">
                  <path d="M5.23 7.21a.75.75 0 011.06 0L10 10.94l3.72-3.73a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.23 8.27a.75.75 0 010-1.06z" />
                </svg>
              </button>

              <div id="mobile-dropdownMenu1" className="hidden absolute right-0 mt-2 w-65 rounded-md bg-white shadow-lg z-20">
                <div className="py-1">
                  <span onClick={() => {
                    navigate('/udyam-registration');
                    document.getElementById('mobile-dropdownMenu1')?.classList?.toggle('hidden')
                    document.getElementById('mobile-menu')?.classList?.toggle('hidden')
                  }} className="cursor-pointer px-4 py-2 text-sm text-black hover:bg-gray-100 flex"><img src="../src/assets\RightAngleIcon.png" className="h-5 w-[14px] mr-2" />Udyam Registration Form</span>
                  <span onClick={() => {
                    navigate('/udyam-re-registration');
                    document.getElementById('mobile-dropdownMenu1')?.classList?.toggle('hidden')
                    document.getElementById('mobile-menu')?.classList?.toggle('hidden')
                  }} className="cursor-pointer px-4 py-2 text-sm text-black hover:bg-gray-100 flex" ><img src="../src/assets\RightAngleIcon.png" className="h-5 w-[14px] mr-2" />Udyam Re-Registration Form</span>
                  <span onClick={() => {
                    navigate('/udyam-cancel');
                    document.getElementById('mobile-dropdownMenu1')?.classList?.toggle('hidden')
                    document.getElementById('mobile-menu')?.classList?.toggle('hidden')
                  }} className="cursor-pointer px-4 py-2 text-sm text-black hover:bg-gray-100 flex"><img src="../src/assets\RightAngleIcon.png" className="h-5 w-[14px] mr-2" />Cancel Udyam Registration Form</span>
                  <span onClick={() => {
                    navigate('/udyam-forgot');
                    document.getElementById('mobile-dropdownMenu1')?.classList?.toggle('hidden')
                    document.getElementById('mobile-menu')?.classList?.toggle('hidden')
                  }} className="cursor-pointer px-4 py-2 text-sm text-black hover:bg-gray-100 flex "><img src="../src/assets\RightAngleIcon.png" className="h-5 w-[14px] mr-2" />Forgot Udyam Registration Form</span>
                </div>
              </div>
            </div>
            <div className="relative block text-left">
              <button onClick={() => {
                document.getElementById('mobile-dropdownMenu2')?.classList?.toggle('hidden')
                document.getElementById('mobile-dropdownMenu1')?.classList?.add('hidden')
              }} className="inline-flex w-full justify-center gap-x-1.5 px-3 py-2 text-sm font-semibold text-white rounded-md">
                Certificate
                <svg viewBox="0 0 20 20" fill="currentColor" className="-mr-1 h-5 w-5 text-white">
                  <path d="M5.23 7.21a.75.75 0 011.06 0L10 10.94l3.72-3.73a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.23 8.27a.75.75 0 010-1.06z" />
                </svg>
              </button>

              <div id="mobile-dropdownMenu2" className="hidden absolute right-0 mt-2 w-55 rounded-md bg-white shadow-lg z-10">
                <div className="py-1">
                  <span onClick={() => {
                    navigate('/udyam-update');
                    document.getElementById('mobile-dropdownMenu2')?.classList?.toggle('hidden')
                    document.getElementById('mobile-menu')?.classList?.toggle('hidden')
                  }} className="cursor-pointer px-4 py-2 text-sm text-black hover:bg-gray-100 flex"><img src="../src/assets\RightAngleIcon.png" className="h-5 w-[14px] mr-2" />Update Udyam Certificate</span>
                  <span onClick={() => {
                    navigate('/udyam-print');
                    document.getElementById('mobile-dropdownMenu2')?.classList?.toggle('hidden')
                    document.getElementById('mobile-menu')?.classList?.toggle('hidden')
                  }} className="cursor-pointer px-4 py-2 text-sm text-black hover:bg-gray-100 flex"><img src="../src/assets\RightAngleIcon.png" className="h-5 w-[14px] mr-2" />Print Udyam Certificate</span>
                  <span onClick={() => {
                    navigate('/udyog-print');
                    document.getElementById('mobile-dropdownMenu2')?.classList?.toggle('hidden')
                    document.getElementById('mobile-menu')?.classList?.toggle('hidden')
                  }} className="cursor-pointer px-4 py-2 text-sm text-black hover:bg-gray-100 flex"><img src="../src/assets\RightAngleIcon.png" className="h-5 w-[14px] mr-2" />Udyog Print Certificate</span>
                  <span onClick={() => {
                    navigate('/sample');
                    document.getElementById('mobile-dropdownMenu2')?.classList?.toggle('hidden')
                    document.getElementById('mobile-menu')?.classList?.toggle('hidden')
                  }} className="cursor-pointer px-4 py-2 text-sm text-black hover:bg-gray-100 flex"><img src="../src/assets\RightAngleIcon.png" className="h-5 w-[14px] mr-2" />Sample Certificate</span>
                </div>
              </div>
            </div>
            <div className="relative block text-left">
              <button onClick={() => {
                document.getElementById('mobile-dropdownMenu1')?.classList?.add('hidden')
                document.getElementById('mobile-dropdownMenu2')?.classList?.add('hidden')
                document.getElementById('mobile-menu')?.classList?.toggle('hidden')
                navigate("/contact-us")
              }} className="inline-flex w-full justify-center gap-x-1.5 px-3 py-2 text-sm font-semibold text-white rounded-md">
                Contact us
              </button>
            </div>
            <div className="relative block text-left">
              <button onClick={() => {
                document.getElementById('mobile-dropdownMenu1')?.classList?.add('hidden')
                document.getElementById('mobile-dropdownMenu2')?.classList?.add('hidden')
                document.getElementById('mobile-menu')?.classList?.toggle('hidden')
                navigate('/blogs')
              }} className="inline-flex w-full justify-center gap-x-1.5 px-3 py-2 text-sm font-semibold text-white rounded-md">
                Blogs
              </button>
            </div>
          </div>
        }
      </nav>
    </>
  );
}

export default Header;