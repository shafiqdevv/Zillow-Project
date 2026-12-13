
from django.contrib import admin
from django.urls import path, include

from rest_framework_simplejwt.views import TokenRefreshView

from apps.properties.auth_views import (
    AdminTokenObtainPairView,
    CustomerTokenObtainPairView,
)


urlpatterns = [
    path("admin/", admin.site.urls),

    path("api/", include("apps.properties.urls")),
    path("api/likes/", include("apps.likes.urls")),
    path("api/tags/", include("apps.tags.urls")),

    # Admin Login
    path(
        "api/token/",
        AdminTokenObtainPairView.as_view(),
        name="admin_token",
    ),

    # Customer Login
    path(
        "api/customer/token/",
        CustomerTokenObtainPairView.as_view(),
        name="customer_token",
    ),

    # Refresh JWT Token
    path(
        "api/token/refresh/",
        TokenRefreshView.as_view(),
        name="token_refresh",
    ),
]
