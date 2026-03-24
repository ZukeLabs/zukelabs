source "https://rubygems.org"

gem "rails", "~> 8.1.2"
gem "propshaft"
gem "pg", "~> 1.1"
gem "puma", ">= 5.0"

# Inertia.js for React frontend
gem "inertia_rails"

# Vite for asset bundling
gem "vite_rails"

# Authentication
gem "omniauth-google-oauth2"
gem "omniauth-rails_csrf_protection"

# Session store
gem "redis", "~> 5.0"

# Windows does not include zoneinfo files
gem "tzinfo-data", platforms: %i[ windows jruby ]

gem "bootsnap", require: false
gem "kamal", require: false
gem "thruster", require: false

group :development, :test do
  gem "debug", platforms: %i[ mri windows ], require: "debug/prelude"
  gem "brakeman", require: false
  gem "rubocop-rails-omakase", require: false
  gem "dotenv-rails"
end

group :development do
  gem "web-console"
end

group :test do
  gem "capybara"
  gem "selenium-webdriver"
end
