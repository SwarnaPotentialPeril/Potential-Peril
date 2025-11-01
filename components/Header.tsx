import React from 'react';

const Header: React.FC = () => {
  // Base64 encoded SVG for the shield logo (dark blue and teal with white checkmark)
  // The original SVG string was malformed and caused parsing errors.
  // Replaced with a simplified, valid base64 SVG for a shield with a checkmark.
  const logoSvgBase64 = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cGF0aCBkPSJNMTIgMUMzIDVWMTFDMyAxNi41NSA2Ljg0IDIxLjc4IDEyIDIzQzE3LjE2IDIxLjc4IDIxIDE2LjU1IDIxIDExVjVMMTIgMVoiIGZpbGw9IiMzN0EyQUMiLz4KICA8cGF0aCBkPSJNMTIgMTdMMTcgOUg3TDEyIDE3WiIgZmlsbD0iIzE3Mzg1NyIvPgogIDxwYXRoIGQ9Ik0xNi41OSA3LjU4TDEwIDE0LjE3TDcuNDEgMTEuNTlMNiAxM0wxMCAxN0wxOCAOOUwxNi41OSA3LjU4WiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+";

  return (
    <header className="bg-gradient-to-r from-teal-600 to-teal-700 text-white p-4 shadow-lg sticky top-0 z-10">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between">
        <h1 className="text-3xl md:text-4xl font-bold font-serif mb-2 sm:mb-0 flex items-center">
          <img src={logoSvgBase64} alt="Potential Peril Logo" className="h-8 w-8 mr-3 drop-shadow-sm" aria-hidden="true" />
          Potential Peril
        </h1>
        <p className="text-md md:text-lg opacity-90">Employee Verification & Risk Assessment</p>
      </div>
    </header>
  );
};

export default Header;