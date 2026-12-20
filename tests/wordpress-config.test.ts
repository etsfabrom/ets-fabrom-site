import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { wordpressUrls } from '../src/lib/wordpress/config';

describe('WordPress installation address', () => {
  test('uses the FABROM installation for the plugin API', () => {
    assert.equal(wordpressUrls().apiUrl, 'https://acca.etsfabrom.com/wp-json/oredy-class/v1');
  });
  test('uses the FABROM installation for teacher administration', () => {
    assert.equal(wordpressUrls().adminUrl, 'https://acca.etsfabrom.com/wp-admin/');
  });
  test('keeps API and administration on the configured installation', () => {
    assert.deepEqual(wordpressUrls('https://example.com/academy/wp-json/oredy-class/v1/'), {
      apiUrl: 'https://example.com/academy/wp-json/oredy-class/v1',
      adminUrl: 'https://example.com/academy/wp-admin/',
    });
  });
});