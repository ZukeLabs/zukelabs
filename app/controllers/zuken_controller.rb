class ZukenController < ApplicationController
  def login
    if current_user
      redirect_to zuken_dashboard_path
    else
      render inertia: "Zuken/Login"
    end
  end

  def logout
    session.delete(:user_id)
    session.delete(:user_email)
    session.delete(:user_name)
    session.delete(:user_avatar)
    redirect_to root_path
  end
end
