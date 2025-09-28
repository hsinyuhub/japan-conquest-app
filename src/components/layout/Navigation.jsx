import { Map, User } from 'lucide-react';
import PropTypes from 'prop-types';

const Navigation = ({ currentPage, setCurrentPage }) => {
  const handlePageChange = (page) => {
    setCurrentPage(page);
    // 直接跳轉到頁面頂部
    window.scrollTo(0, 0);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:block bg-white border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <div className="text-3xl">🗾</div>
              <h1 className="text-2xl font-bold text-neutral-900 tracking-tight">日本制霸</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Left Navigation Item */}
              <button
                onClick={() => handlePageChange('map')}
                className={`flex items-center space-x-3 px-5 py-3 rounded-2xl font-semibold transition-all duration-200 ${
                  currentPage === 'map'
                    ? 'text-japanese-700'
                    : 'text-neutral-600 hover:text-japanese-600 hover:bg-neutral-50'
                }`}
              >
                <Map className="w-5 h-5" />
                <span>制霸地圖</span>
              </button>
              
              {/* Right Navigation Item */}
              <button
                onClick={() => handlePageChange('profile')}
                className={`flex items-center space-x-3 px-5 py-3 rounded-2xl font-semibold transition-all duration-200 ${
                  currentPage === 'profile'
                    ? 'text-japanese-700'
                    : 'text-neutral-600 hover:text-japanese-600 hover:bg-neutral-50'
                }`}
              >
                <User className="w-5 h-5" />
                <span>個人檔案</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav
        className="md:hidden bg-white border-t border-neutral-100 z-50"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          transform: 'translateZ(0)',
          willChange: 'transform'
        }}
      >
        <div className="flex items-center">
          {/* Left Navigation Item */}
          <button
            onClick={() => handlePageChange('map')}
            className={`flex-1 flex flex-col items-center justify-center py-4 px-2 text-xs font-semibold transition-all duration-200 ${
              currentPage === 'map'
                ? 'text-japanese-700'
                : 'text-neutral-500 hover:text-japanese-600 hover:bg-neutral-50'
            }`}
          >
            <Map className={`w-6 h-6 mb-1 ${currentPage === 'map' ? 'text-japanese-600' : 'text-neutral-400'}`} />
            <span>制霸地圖</span>
          </button>
          
          {/* Right Navigation Item */}
          <button
            onClick={() => handlePageChange('profile')}
            className={`flex-1 flex flex-col items-center justify-center py-4 px-2 text-xs font-semibold transition-all duration-200 ${
              currentPage === 'profile'
                ? 'text-japanese-700'
                : 'text-neutral-500 hover:text-japanese-600 hover:bg-neutral-50'
            }`}
          >
            <User className={`w-6 h-6 mb-1 ${currentPage === 'profile' ? 'text-japanese-600' : 'text-neutral-400'}`} />
            <span>個人檔案</span>
          </button>
        </div>
      </nav>
    </>
  );
};

Navigation.propTypes = {
  currentPage: PropTypes.string.isRequired,
  setCurrentPage: PropTypes.func.isRequired,
};

export default Navigation;