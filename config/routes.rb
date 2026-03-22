Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  # Redirect to localhost from 127.0.0.1 to use same IP address with Vite server
  constraints(host: "127.0.0.1") do
    get "(*path)", to: redirect { |params, req| "#{req.protocol}localhost:#{req.port}/#{params[:path]}" }
  end

  # Public pages
  root "pages#home"

  # Hidden zuken login — not linked from public nav
  get  "/zuken",          to: "zuken#login",    as: :zuken_login
  # Google redirects here with GET; keep POST for compatibility with some setups
  match "/auth/google_oauth2/callback", to: "auth#google_callback", via: %i[get post]
  get  "/auth/failure",   to: "auth#failure",   as: :auth_failure
  delete "/zuken/logout", to: "zuken#logout",   as: :zuken_logout

  # Protected dashboard — only accessible when logged in
  scope "/zuken" do
    get    "/dashboard",          to: "dashboard#index",    as: :zuken_dashboard
    get    "/team",               to: "team#index",         as: :zuken_team
    post   "/projects",           to: "projects#create",    as: :zuken_projects
    patch  "/projects/:id",       to: "projects#update",    as: :zuken_project
    delete "/projects/:id",       to: "projects#destroy"
  end
end
