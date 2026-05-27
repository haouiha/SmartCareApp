/**
 * Patch React.version to match the version bundled in react-native's renderer (19.2.3).
 * Remove once react is upgraded: npm install react@19.2.3 react-test-renderer@19.2.3
 */
const React = require('react');
if (React.version !== '19.2.3') {
  React.version = '19.2.3';
}
