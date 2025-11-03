// upload.js
import { createClient } from '@supabase/supabase-js'
import fs from 'fs'

// Replace these with your real details 👇
const SUPABASE_URL = 'https://pgntgxjiqvnjupwturnm.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBnbnRneGppcXZuanVwd3R1cm5tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxOTMzNTUsImV4cCI6MjA3Nzc2OTM1NX0.7zoicMn-8_CbM0EzP5RTZXXvVPSB3DoPjJsFhLmxz90'
const BUCKET_NAME = 'SIPCalculator'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

async function uploadHTML() {
  const fileContent = fs.readFileSync('./UpdatedSIPCalculator.html') // or your filename

  const { data, error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload('UpdatedSIPCalculator.html', fileContent, {
      cacheControl: '3600',
      upsert: true,
      contentType: 'text/html',
    })

  if (error) {
    console.error('❌ Upload failed:', error)
  } else {
    console.log('✅ File uploaded successfully:', data)
  }
}

uploadHTML()
