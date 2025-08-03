"use client";

import { useEffect } from 'react';

const ScriptLoader = ({ src, id }) => {
  useEffect(() => {
    // Create a script element
    const script = document.createElement('script');
    script.src = src;

    script.id = id;
    script.async = true;

    // Append the script to the document body
    document.body.appendChild(script);

    // Cleanup: Remove the script when the component unmounts
    return () => {
      document.body.removeChild(script);
    };
  }, [src]); // Re-run if the src changes

  return null; // This component doesn't render anything
};

export default ScriptLoader;