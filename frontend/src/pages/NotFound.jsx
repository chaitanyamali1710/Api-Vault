import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-9xl font-bold gradient-text mb-4">404</div>
        <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
        <p className="text-xl text-gray-400 mb-8">The page you're looking for doesn't exist.</p>
        <Link to="/" className="inline-block px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg font-semibold">Go Home</Link>
      </div>
    </div>
  );
};

export default NotFound;
