import React from 'react';

const TopBanner = ({
    isLoginPage = false,
    search = '',
    setSearch = () => {}
}) => {
    return (
        <div className="w-full bg-white border-b border-gray-200 px-8 py-3 flex items-center justify-between shadow-sm">

            {/* SEARCH */}
            <div className="flex items-center">
                {!isLoginPage ? (
                    <input
                        type="text"
                        placeholder="ابحث عن موظف أو طلب..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-64 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    
                ) : (
                    <div className="w-64"></div>
                )}
            </div>

            {/* TITLE */}
            <div className="text-center">
                <h1 className="text-xl font-semibold text-gray-800">
                    نظام تدبير العطل
                </h1>
                <p className="text-sm text-gray-500">
                    المحكمة الابتدائية – القنيطرة
                </p>
            </div>

            {/* LOGO */}
            <div className="flex items-center">
                <img
                    src="/logo.png"
                    alt="وزارة العدل"
                    className="h-14 w-auto object-contain"
                />
            </div>

        </div>
    );
};

export default TopBanner;