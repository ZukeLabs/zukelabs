class ZukenController < ApplicationController
  def login
    if current_user
      redirect_to zuken_dashboard_path
    else
      render inertia: "Zuken/Login"
    end
  end

  def logout
    session.delete(:user_db_id)
    redirect_to root_path
  end
end
