class AuthController < ApplicationController
  ALLOWED_DOMAIN = "zukelabs.com"

  def google_callback
    auth = request.env["omniauth.auth"]

    unless auth
      redirect_to auth_failure_path(message: "no_auth")
      return
    end

    email = auth.info.email.to_s.downcase

    unless email.end_with?("@#{ALLOWED_DOMAIN}")
      redirect_to zuken_login_path, alert: "Access restricted to @#{ALLOWED_DOMAIN} accounts."
      return
    end

    session[:user_id]     = auth.uid
    session[:user_email]  = email
    session[:user_name]   = auth.info.name
    session[:user_avatar] = auth.info.image

    redirect_to zuken_dashboard_path
  end

  def failure
    render inertia: "Zuken/Login", props: { error: params[:message] || "Authentication failed." }
  end
end
