class ApplicationController < ActionController::Base
  allow_browser versions: :modern

  private

  def current_user
    return nil unless session[:user_db_id]
    @current_user ||= User.find_by(id: session[:user_db_id])
  end

  def require_zuken!
    unless current_user
      redirect_to zuken_login_path, alert: "Please sign in."
    end
  end

  helper_method :current_user
end
