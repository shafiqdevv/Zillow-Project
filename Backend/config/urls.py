
from django.contrib import admin
from django.urls import path, include

from rest_framework_simplejwt.views import TokenRefreshView

from apps.users.auth_views import (
    AdminTokenObtainPairView,
    CustomerTokenObtainPairView,
)

urlpatterns = [
    path("admin/", admin.site.urls),

    path("api/", include("apps.properties.urls")),
    path("api/", include("apps.users.urls")),

    path("api/likes/", include("apps.likes.urls")),
    path("api/tags/", include("apps.tags.urls")),

    path(
        "api/token/",
        AdminTokenObtainPairView.as_view(),
        name="admin_token",
    ),

    path(
        "api/customer/token/",
        CustomerTokenObtainPairView.as_view(),
        name="customer_token",
    ),

    path(
        "api/token/refresh/",
        TokenRefreshView.as_view(),
        name="token_refresh",
    ),
    
    path("api/agents/", include("apps.agents.urls")),
]
