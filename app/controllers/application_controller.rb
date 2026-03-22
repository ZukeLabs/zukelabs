class ApplicationController < ActionController::Base
  allow_browser versions: :modern

  private

  def current_user
    return nil unless session[:user_email]
    {
      id: session[:user_id],
      email: session[:user_email],
      name: session[:user_name],
      avatar: session[:user_avatar]
    }
  end

  def require_zuken!
    unless current_user
      redirect_to zuken_login_path, alert: "Please sign in."
    end
  end

  helper_method :current_user
end
